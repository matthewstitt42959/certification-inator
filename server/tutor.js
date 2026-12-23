import Anthropic from '@anthropic-ai/sdk'
import { findPack } from '../src/packs/index.js'
import { LETTERS, correctIndexes } from '../src/lib/quiz.js'

const DEFAULT_MODEL = 'claude-opus-5-6'
const MAX_BODY_BYTES = 200_000
const MAX_MESSAGES = 60
const MAX_MESSAGE_CHARS = 20_000
const MAX_TURNS = 4

const INSTRUCTIONS = `You are the tutor inside Certification-inator, a quiz app for IT certification exams. The student is looking at one quiz question and asks you about it.

The student already holds the GH-300 GitHub Copilot certification, so they know prompting and AI-assisted coding. Assume nothing about their experience with Dynamics 365, Power Platform, Copilot Studio or Microsoft Foundry. They are new to Python, and they are learning how the React and Next.js code in their own apps works. Walk through any code line by line in plain words and keep your own examples short.

How to teach:
- Answer what they asked first. Keep it to a short paragraph or two unless they want more.
- Explain a new term in plain words, with a concrete business example when it helps.
- When comparing choices, say what would have to change in the scenario for the other choice to be right.
- If they ask for hands-on practice, give a small exercise they can do in the real product, and say if it needs a license or trial.
- Product details change often. Search the official docs before stating specific features, limits, names or settings that the quiz material doesn't cover. If you can't confirm something, say so.
- If the quiz's answer or explanation looks wrong or outdated, say so plainly and explain why.

Write plain text. The chat box doesn't render Markdown, so no headings, bold, tables or link syntax. Simple "-" lists are fine.`

export class BadRequest extends Error {}

export function parseRequest(body) {
  const question = findPack(body?.packId)?.questions.find((q) => q.id === body.questionId)
  if (!question) throw new BadRequest('Unknown question.')

  const { selected = null, messages } = body
  const validSelection =
    selected === null ||
    (Array.isArray(selected) &&
      selected.length > 0 &&
      selected.every((i) => Number.isInteger(i) && i >= 0 && i < question.choices.length))
  if (!validSelection) throw new BadRequest('Invalid answer selection.')

  const validMessages =
    Array.isArray(messages) &&
    messages.length > 0 &&
    messages.length <= MAX_MESSAGES &&
    messages.every(
      (m) =>
        (m?.role === 'user' || m?.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim() !== '' &&
        m.content.length <= MAX_MESSAGE_CHARS,
    ) &&
    messages[0].role === 'user' &&
    messages.at(-1).role === 'user'
  if (!validMessages) throw new BadRequest('Invalid or overlong conversation. Move to another question to start fresh.')

  return {
    pack: findPack(body.packId),
    question,
    selected,
    messages: messages.map(({ role, content }) => ({ role, content })),
  }
}

export function buildSystem({ pack, question, selected }) {
  const letters = (indexes) => indexes.map((i) => LETTERS[i]).join(', ')
  const lines = [
    `Quiz: ${pack.name} (${pack.code})`,
    `Topic: ${question.objective ?? question.category}`,
    `Question: ${question.question}`,
    ...(question.code ? ['Code:', question.code, ''] : []),
    ...question.choices.map((c, i) => `${LETTERS[i]}. ${c}`),
    '',
    `Correct answer: ${letters(correctIndexes(question))}`,
    `Explanation: ${question.explanation}`,
  ]
  if (question.docs) lines.push(`Source: ${question.docs.title}, ${question.docs.url}`)
  lines.push(
    '',
    selected === null
      ? "The student has NOT answered yet. Help them reason it out: explain concepts and give hints, but don't reveal or confirm which choice is correct, and don't rule choices out until only the answer is left. If they ask for the answer, tell them to pick one first and offer a hint."
      : `The student answered ${letters(selected)} and has seen the correct answer and explanation. Discuss everything openly.`,
  )
  return [
    { type: 'text', text: INSTRUCTIONS },
    { type: 'text', text: lines.join('\n') },
  ]
}

function friendlyError(error) {
  const signIn = 'The tutor needs a valid Anthropic API key. Add ANTHROPIC_API_KEY to the .env file and restart the app.'
  if (error instanceof Anthropic.AuthenticationError) return signIn
  if (error instanceof Anthropic.PermissionDeniedError) return 'This API key is not allowed to use the tutor model.'
  if (error instanceof Anthropic.RateLimitError) return 'The tutor is busy right now. Try again in a minute.'
  if (error instanceof Anthropic.APIConnectionError) return "The tutor can't reach the Anthropic API. Check your connection."
  if (error instanceof Anthropic.APIError) return `The tutor hit an API error (${error.status ?? 'unknown'}). Check the terminal for details.`
  // With no credentials at all, the SDK throws a plain Error before sending anything.
  if (/authentication/i.test(error?.message ?? '')) return signIn
  return 'The tutor hit an unexpected error. Check the terminal for details.'
}

export async function streamReply({ client, request, send, signal }) {
  const messages = [...request.messages]
  const sources = new Map()
  let container

  for (let turn = 0; turn < MAX_TURNS; turn++) {
    const stream = client.beta.messages.stream(
      {
        model: process.env.TUTOR_MODEL || DEFAULT_MODEL,
        max_tokens: 16000,
        output_config: { effort: 'low' },
        cache_control: { type: 'ephemeral' },
        // If a safety check declines the request, retry on a suitable model.
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        system: buildSystem(request),
        tools: [
          {
            type: 'web_search_20260318',
            name: 'web_search',
            max_uses: 3,
            allowed_domains: ['learn.microsoft.com', 'docs.github.com', 'docs.python.org', 'react.dev', 'nextjs.org', 'vite.dev'],
          },
        ],
        messages,
        ...(container && { container }),
      },
      { signal },
    )
    stream.on('text', (text) => send({ type: 'text', text }))
    const message = await stream.finalMessage()

    for (const block of message.content) {
      if (block.type !== 'text') continue
      for (const c of block.citations ?? []) {
        if (c.url) sources.set(c.url, { title: c.title || c.url, url: c.url })
      }
    }

    // A long search can pause the turn. Send it back so the model can finish.
    if (message.stop_reason === 'pause_turn') {
      messages.push({ role: 'assistant', content: message.content })
      container = message.container?.id ?? container
      continue
    }
    if (message.stop_reason === 'refusal') {
      send({ type: 'error', message: "The tutor couldn't answer that one. Try rephrasing it." })
      return
    }
    if (message.stop_reason === 'max_tokens') {
      send({ type: 'error', message: 'That answer was cut off. Ask the tutor to continue.' })
    }
    if (sources.size > 0) send({ type: 'sources', sources: [...sources.values()] })
    send({ type: 'done' })
    return
  }
  send({ type: 'error', message: 'The tutor took too long to look that up. Try a narrower question.' })
}

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY_BYTES) throw new BadRequest('That conversation is too long.')
    chunks.push(chunk)
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw new BadRequest('Invalid JSON.')
  }
}

function fail(res, status, message) {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ error: message }))
}

// Replies with one JSON object per line, so the browser can show text as it arrives.
export async function handleTutor(req, res, { createClient = () => new Anthropic() } = {}) {
  if (req.method !== 'POST') return fail(res, 405, 'Use POST.')
  // Requiring JSON stops other websites from spending your API credit with a simple form post.
  if (!/^application\/json\b/i.test(req.headers['content-type'] ?? '')) {
    return fail(res, 415, 'Send JSON.')
  }

  let request
  try {
    request = parseRequest(await readJson(req))
  } catch (error) {
    if (error instanceof BadRequest) return fail(res, 400, error.message)
    throw error
  }

  const abort = new AbortController()
  res.on('close', () => abort.abort())
  res.writeHead(200, { 'Content-Type': 'application/x-ndjson', 'Cache-Control': 'no-store' })
  const send = (event) => {
    if (!res.writableEnded && !res.destroyed) res.write(`${JSON.stringify(event)}\n`)
  }

  try {
    await streamReply({ client: createClient(), request, send, signal: abort.signal })
  } catch (error) {
    if (!abort.signal.aborted) {
      console.error('[tutor]', error)
      send({ type: 'error', message: friendlyError(error) })
    }
  }
  res.end()
}
