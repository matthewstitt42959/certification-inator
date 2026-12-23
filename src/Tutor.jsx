import { useEffect, useRef, useState } from 'react'

const UNAVAILABLE = 'The tutor is not available here. Run the app with "npm run dev" to use it.'

async function* readEvents(response) {
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader()
  let buffer = ''
  while (true) {
    const { done, value } = await reader.read()
    if (done) return
    buffer += value
    const lines = buffer.split('\n')
    buffer = lines.pop()
    for (const line of lines) if (line) yield JSON.parse(line)
  }
}

// Mount with key={question.id}, so each question gets its own conversation.
export default function Tutor({ packId, question, selected, onAsk }) {
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const abortRef = useRef(null)
  const logRef = useRef(null)

  useEffect(() => () => abortRef.current?.abort(), [])
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [messages, error])

  const suggestions = selected
    ? ['Why are the other choices wrong?', 'Give me a real-world example', 'Give me a hands-on exercise']
    : ['Give me a hint', 'Explain the key terms']

  async function ask(text) {
    const content = text.trim()
    if (!content || busy) return
    const history = [...messages, { role: 'user', content }]
    setMessages(history)
    setDraft('')
    setError(null)
    setBusy(true)
    onAsk()

    const abort = new AbortController()
    abortRef.current = abort
    let reply = ''
    let sources
    try {
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packId,
          questionId: question.id,
          selected,
          messages: history.map(({ role, content }) => ({ role, content })),
        }),
        signal: abort.signal,
      })
      if (!response.headers.get('content-type')?.includes('json')) throw new Error(UNAVAILABLE)
      if (!response.ok) throw new Error((await response.json()).error ?? UNAVAILABLE)

      let finished = false
      for await (const event of readEvents(response)) {
        if (event.type === 'text') reply += event.text
        if (event.type === 'sources') sources = event.sources
        if (event.type === 'error') setError(event.message)
        if (event.type === 'error' || event.type === 'done') finished = true
        if (reply) setMessages([...history, { role: 'assistant', content: reply, sources }])
      }
      if (!finished) setError('The connection dropped before the tutor finished.')
    } catch (e) {
      if (abort.signal.aborted) return
      setError(e instanceof TypeError ? "Can't reach the tutor. Is the app still running?" : e.message)
    }
    setBusy(false)
  }

  const waiting = busy && messages.at(-1)?.role === 'user'

  return (
    <section className="card tutor" aria-label="Tutor">
      <h2>Ask the tutor</h2>
      {!selected && <p className="tutor-note">Hints only until you answer.</p>}

      {(messages.length > 0 || error) && (
        <div className="tutor-log" ref={logRef} role="log">
          {messages.map((m, i) => (
            <div key={i} className={`tutor-msg ${m.role}`}>
              {m.content}
              {m.sources && (
                <ul className="tutor-sources">
                  {m.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {waiting && <div className="tutor-msg assistant pending">Thinking…</div>}
          {error && <div className="tutor-error" role="alert">{error}</div>}
        </div>
      )}

      <div className="tutor-suggestions">
        {suggestions.map((s) => (
          <button key={s} type="button" disabled={busy} onClick={() => ask(s)}>{s}</button>
        ))}
      </div>

      <form
        className="tutor-form"
        onSubmit={(e) => {
          e.preventDefault()
          ask(draft)
        }}
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask about this question"
          aria-label="Ask about this question"
          maxLength={2000}
        />
        <button className="btn btn-primary" disabled={busy || !draft.trim()}>Ask</button>
      </form>
    </section>
  )
}
