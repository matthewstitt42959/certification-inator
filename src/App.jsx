import { useEffect, useState } from 'react'
import { packs } from './packs'
import { LETTERS, correctIndexes, isCorrect, isMulti, shuffle } from './lib/quiz'
import {
  categoryStats, dueQuestions, loadProgress, questionKey, recordAnswer, recordTutorUse, saveProgress,
} from './lib/progress'
import Tutor from './Tutor'

const QUICK_SIZE = 10

function getModes(pack, progress) {
  const due = dueQuestions(pack, progress)
  const total = pack.questions.length
  return [
    { id: 'all', title: 'Full practice', detail: `All ${total} questions, with the tutor`, pick: () => pack.questions },
    { id: 'quick', title: 'Quick practice', detail: `${QUICK_SIZE} random questions, with the tutor`, pick: () => shuffle(pack.questions).slice(0, QUICK_SIZE) },
    {
      id: 'review',
      title: 'Review',
      detail: due.length ? `${due.length} due: missed, or ready for a refresh` : 'Nothing due right now',
      disabled: due.length === 0,
      pick: () => shuffle(due),
    },
    { id: 'mock', title: 'Mock exam', detail: `${total} questions, no tutor, results at the end`, pick: () => shuffle(pack.questions) },
  ]
}

// ── Shared pieces ─────────────────────────────────────────────────────────────
function Explanation({ question, title }) {
  return (
    <div className="explanation">
      <strong>{title}</strong>
      {question.explanation}
      {question.docs && (
        <a className="docs-link" href={question.docs.url} target="_blank" rel="noreferrer">
          Read more: {question.docs.title}
        </a>
      )}
    </div>
  )
}

function QuestionText({ question }) {
  return (
    <>
      <div className="question-text">{question.question}</div>
      {/* Focusable, so long lines can be scrolled with the keyboard. */}
      {question.code && <pre className="question-code" tabIndex={0}>{question.code}</pre>}
    </>
  )
}

function Choices({ question, selected, revealed, onChoose }) {
  const correct = correctIndexes(question)
  return (
    <div className="choices">
      {question.choices.map((choice, idx) => {
        const picked = selected.includes(idx)
        let cls = 'choice-btn'
        if (revealed && correct.includes(idx)) cls += ' correct'
        else if (revealed && picked) cls += ' incorrect'
        else if (picked) cls += ' selected'
        return (
          <button key={idx} className={cls} disabled={revealed} aria-pressed={picked} onClick={() => onChoose?.(idx)}>
            <span className="choice-label">{LETTERS[idx]}</span>
            <span className={`choice-text ${question.codeChoices ? 'code' : ''}`}>{choice}</span>
            {revealed && picked && <span className="choice-tag">Your answer</span>}
          </button>
        )
      })}
    </div>
  )
}

// ── Home Screen ───────────────────────────────────────────────────────────────
function HomeScreen({ pack, progress, onPickPack, onStart }) {
  const [modeId, setModeId] = useState('all')
  const modes = getModes(pack, progress)
  const mode = modes.find((m) => m.id === modeId && !m.disabled) ?? modes[0]

  return (
    <div className="home">
      <div className="pack-tabs">
        {packs.map((p) => (
          <button key={p.id} className={p.id === pack.id ? 'active' : ''} aria-pressed={p.id === pack.id} onClick={() => onPickPack(p.id)}>
            {p.code}
          </button>
        ))}
      </div>
      <h2>{pack.name}</h2>
      {pack.note && <p>{pack.note}</p>}

      <div className="mode-grid">
        {modes.map((m) => (
          <button
            key={m.id}
            className={`mode-card ${m.id === mode.id ? 'active' : ''}`}
            aria-pressed={m.id === mode.id}
            disabled={m.disabled}
            onClick={() => setModeId(m.id)}
          >
            <h3>{m.title}</h3>
            <p>{m.detail}</p>
          </button>
        ))}
      </div>

      <button className="btn btn-primary btn-start" onClick={() => onStart(mode)}>Start</button>

      <div className="topics-list">
        <h3>Correct on your last try</h3>
        <ul>
          {categoryStats(pack, progress).map((c) => (
            <li key={c.name}>
              <span>{c.name}</span>
              <span>{c.correct} of {c.total}</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(c.correct / c.total) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// ── Quiz Screen ───────────────────────────────────────────────────────────────
function QuizScreen({ pack, quiz, mock, onAnswer, onTutorUse, onFinish, onQuit }) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState([])
  const [revealed, setRevealed] = useState(false)
  const [askedTutor, setAskedTutor] = useState(false)
  const [answers, setAnswers] = useState([]) // { questionId, selected, correct }

  const q = quiz[current]
  const multi = isMulti(q)
  const isLast = current === quiz.length - 1
  const pct = Math.round((current / quiz.length) * 100)

  function submit(choice) {
    const answer = { questionId: q.id, selected: choice, correct: isCorrect(q, choice) }
    onAnswer(answer, askedTutor)
    const next = [...answers, answer]
    setAnswers(next)
    return next
  }

  function advance(allAnswers) {
    if (isLast) return onFinish(allAnswers)
    setCurrent(current + 1)
    setSelected([])
    setRevealed(false)
    setAskedTutor(false)
  }

  function reveal(choice) {
    submit(choice)
    setRevealed(true)
  }

  function handleChoose(idx) {
    const choice = !multi
      ? [idx]
      : selected.includes(idx)
        ? selected.filter((i) => i !== idx)
        : [...selected, idx].sort((a, b) => a - b)
    setSelected(choice)
    if (!multi && !mock) reveal(choice)
  }

  function handleAsk() {
    if (revealed) onTutorUse(q.id)
    else setAskedTutor(true)
  }

  const nextLabel = isLast ? 'See results' : 'Next question →'

  return (
    <>
      <div className="progress-wrapper">
        <div className="progress-meta">
          <span>Question {current + 1} of {quiz.length}</span>
          <span>{pct}% complete</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="card">
        <div className="category-badge">{q.category}</div>
        <QuestionText question={q} />
        <Choices question={q} selected={selected} revealed={revealed} onChoose={handleChoose} />
        {revealed && (
          <Explanation question={q} title={isCorrect(q, selected) ? '✓ Correct' : '✗ Not quite'} />
        )}
      </div>

      <div className="nav-row">
        <button className="btn btn-danger" onClick={onQuit}>Quit</button>
        {mock && (
          <button className="btn btn-primary" disabled={!selected.length} onClick={() => advance(submit(selected))}>
            {nextLabel}
          </button>
        )}
        {!mock && multi && !revealed && (
          <button className="btn btn-primary" disabled={!selected.length} onClick={() => reveal(selected)}>
            Check answer
          </button>
        )}
        {revealed && (
          <button className="btn btn-primary" onClick={() => advance(answers)}>{nextLabel}</button>
        )}
      </div>

      {!mock && (
        <Tutor key={q.id} packId={pack.id} question={q} selected={revealed ? selected : null} onAsk={handleAsk} />
      )}
    </>
  )
}

// ── Results Screen ────────────────────────────────────────────────────────────
function ResultsScreen({ pack, answers, onRestart, onReview, onHome }) {
  const correct = answers.filter((a) => a.correct).length
  const total = answers.length
  const pct = Math.round((correct / total) * 100)
  const passed = pct >= pack.passThreshold

  return (
    <div className="results card">
      <div className={`score-ring ${passed ? 'pass' : 'fail'}`}>
        <div className="score-pct">{pct}%</div>
        <div className="score-label">{correct} of {total}</div>
      </div>

      <h2 className="result-title">{passed ? 'Great work!' : 'Keep studying!'}</h2>
      <p className="result-subtitle">
        {passed ? 'You reached' : 'You are below'} the {pack.passThreshold}% practice target.
        {correct < total && ' Missed questions are waiting in Review.'}
      </p>

      <div className="result-actions">
        <button className="btn btn-secondary" onClick={onHome}>Home</button>
        <button className="btn btn-secondary" onClick={onReview}>See answers</button>
        <button className="btn btn-primary" onClick={onRestart}>Try again</button>
      </div>
    </div>
  )
}

// ── Answers Screen ────────────────────────────────────────────────────────────
function AnswersScreen({ quiz, answers, onBack }) {
  const back = <button className="btn btn-secondary" onClick={onBack}>← Back to results</button>
  return (
    <>
      <div className="review-header">
        {back}
        <h2>Your answers</h2>
      </div>
      {quiz.map((q, idx) => (
        <div className="card review-item" key={q.id}>
          <div className="category-badge">{q.category}</div>
          <div className="question-number">Question {idx + 1}</div>
          <QuestionText question={q} />
          <Choices question={q} selected={answers[idx].selected} revealed />
          <Explanation question={q} title={answers[idx].correct ? '✓ Correct' : '✗ Not quite'} />
        </div>
      ))}
      <div className="nav-row">{back}</div>
    </>
  )
}

// ── App Root ──────────────────────────────────────────────────────────────────
export default function App() {
  const [packId, setPackId] = useState(packs[0].id)
  const [progress, setProgress] = useState(loadProgress)
  const [screen, setScreen] = useState('home') // 'home' | 'quiz' | 'results' | 'answers'
  const [run, setRun] = useState(null) // { quiz, mock }
  const [answers, setAnswers] = useState([])
  const pack = packs.find((p) => p.id === packId)

  useEffect(() => saveProgress(progress), [progress])

  function startQuiz(quiz, mock) {
    setRun({ quiz, mock })
    setAnswers([])
    setScreen('quiz')
  }

  return (
    <div className="app">
      <div className="header">
        <h1>Certification-inator</h1>
        {screen !== 'home' && <p>{pack.code} · {pack.name}</p>}
      </div>

      {screen === 'home' && (
        <HomeScreen
          pack={pack}
          progress={progress}
          onPickPack={setPackId}
          onStart={(mode) => startQuiz(mode.pick(), mode.id === 'mock')}
        />
      )}
      {screen === 'quiz' && (
        <QuizScreen
          pack={pack}
          quiz={run.quiz}
          mock={run.mock}
          onAnswer={({ questionId, correct }, askedTutor) =>
            setProgress((p) => recordAnswer(p, questionKey(pack.id, questionId), { correct, askedTutor }))}
          onTutorUse={(questionId) => setProgress((p) => recordTutorUse(p, questionKey(pack.id, questionId)))}
          onFinish={(all) => {
            setAnswers(all)
            setScreen('results')
          }}
          onQuit={() => setScreen('home')}
        />
      )}
      {screen === 'results' && (
        <ResultsScreen
          pack={pack}
          answers={answers}
          onRestart={() => startQuiz(shuffle(run.quiz), run.mock)}
          onReview={() => setScreen('answers')}
          onHome={() => setScreen('home')}
        />
      )}
      {screen === 'answers' && (
        <AnswersScreen quiz={run.quiz} answers={answers} onBack={() => setScreen('results')} />
      )}
    </div>
  )
}
