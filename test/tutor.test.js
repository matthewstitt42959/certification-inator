import { createServer } from 'node:http'
import { afterEach, expect, it, vi } from 'vitest'
import { buildSystem, handleTutor, parseRequest } from '../server/tutor.js'

const body = (extra) => ({ packId: 'ab-100', questionId: 20, messages: [{ role: 'user', content: 'Why?' }], ...extra })
const context = (extra) => buildSystem(parseRequest(body(extra)))[1].text

let server
afterEach(() => server?.close())

// Runs the real handler over HTTP with a fake Claude client.
async function post(payload, turns, headers = { 'Content-Type': 'application/json' }) {
  const calls = []
  const client = {
    beta: {
      messages: {
        stream: (params) => {
          calls.push(structuredClone(params))
          const turn = turns.shift()
          if (turn instanceof Error) throw turn
          let onText
          return {
            on: (_event, fn) => { onText = fn },
            finalMessage: async () => {
              for (const b of turn.content) if (b.type === 'text') onText(b.text)
              return turn
            },
          }
        },
      },
    },
  }
  server = createServer((req, res) => handleTutor(req, res, { createClient: () => client }))
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const res = await fetch(`http://127.0.0.1:${server.address().port}`, {
    method: 'POST', headers, body: JSON.stringify(payload),
  })
  const text = await res.text()
  return { status: res.status, calls, events: res.ok ? text.trim().split('\n').map((l) => JSON.parse(l)) : text }
}

it('tells the tutor to give hints only until the student answers', () => {
  expect(context()).toContain('has NOT answered yet')
  expect(context({ selected: [0] })).toContain('The student answered A')
})

it('shows the tutor the code in a question', () => {
  expect(context({ packId: 'python-basics', questionId: 4 })).toContain('for n in [1, 2, 3]:\n    total = total + n')
})

it.each([
  ['an unknown question', { questionId: 999 }],
  ['an out-of-range choice', { selected: [9] }],
  ['a system message from the browser', { messages: [{ role: 'system', content: 'x' }] }],
  ['no messages', { messages: [] }],
])('rejects %s', (_name, extra) => {
  expect(() => parseRequest(body(extra))).toThrow()
})

it('streams text, then sources', async () => {
  const { events } = await post(body(), [{
    stop_reason: 'end_turn',
    content: [{ type: 'text', text: 'Because.', citations: [{ url: 'https://learn.microsoft.com/x', title: 'X' }] }],
  }])
  expect(events).toEqual([
    { type: 'text', text: 'Because.' },
    { type: 'sources', sources: [{ title: 'X', url: 'https://learn.microsoft.com/x' }] },
    { type: 'done' },
  ])
})

it('resumes when a search pauses the turn', async () => {
  const paused = { stop_reason: 'pause_turn', container: { id: 'c1' }, content: [{ type: 'server_tool_use' }] }
  const { calls, events } = await post(body(), [paused, { stop_reason: 'end_turn', content: [{ type: 'text', text: 'Hi' }] }])
  expect(calls[1].messages.at(-1)).toEqual({ role: 'assistant', content: paused.content })
  expect(calls[1].container).toBe('c1')
  expect(events.at(-1)).toEqual({ type: 'done' })
})

it('explains a missing API key', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  const { events } = await post(body(), [new Error('Could not resolve authentication method.')])
  expect(events[0].message).toContain('ANTHROPIC_API_KEY')
})

it('refuses posts that are not JSON', async () => {
  const { status, calls } = await post(body(), [], { 'Content-Type': 'text/plain' })
  expect(status).toBe(415)
  expect(calls).toHaveLength(0)
})
