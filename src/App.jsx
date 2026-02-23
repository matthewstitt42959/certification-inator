import { useState, useMemo } from 'react'
import { questions, PASS_THRESHOLD } from './questions'

// ── Helpers ──────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const MODES = {
  ALL: 'all',
  RANDOM20: 'random20',
}

// ── Home Screen ───────────────────────────────────────────────────────────────
function HomeScreen({ onStart }) {
  const [mode, setMode] = useState(MODES.ALL)

  const categories = useMemo(
    () => [...new Set(questions.map((q) => q.category))],
    []
  )

  return (
    <div className="home">
      <div className="home-icon">🤖</div>
      <h2>GitHub Copilot Cert Prep</h2>
      <p>
        Practice for the <strong>GitHub Copilot</strong> certification exam with{' '}
        {questions.length} questions covering all key exam topics.
      </p>

      <div className="mode-grid">
        <button
          className={`mode-card ${mode === MODES.ALL ? 'active' : ''}`}
          onClick={() => setMode(MODES.ALL)}
        >
          <h3>Full Quiz</h3>
          <p>All {questions.length} questions in order</p>
        </button>
        <button
          className={`mode-card ${mode === MODES.RANDOM20 ? 'active' : ''}`}
          onClick={() => setMode(MODES.RANDOM20)}
        >
          <h3>Quick Practice</h3>
          <p>20 random questions</p>
        </button>
      </div>

      <div className="topics-list">
        <h3>Topics Covered</h3>
        <ul>
          {categories.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>

      <button className="btn btn-primary" style={{ fontSize: '1rem', padding: '12px 36px' }} onClick={() => onStart(mode)}>
        Start Quiz
      </button>
    </div>
  )
}

// ── Quiz Screen ───────────────────────────────────────────────────────────────
function QuizScreen({ quiz, onFinish, onQuit }) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)   // index of chosen answer
  const [answers, setAnswers] = useState([])         // { questionId, selected, correct }
  const [showExplanation, setShowExplanation] = useState(false)

  const q = quiz[current]
  const isAnswered = selected !== null
  const isLast = current === quiz.length - 1

  function handleChoose(idx) {
    if (isAnswered) return
    const correct = idx === q.answer
    setSelected(idx)
    setShowExplanation(true)
    setAnswers((prev) => [...prev, { questionId: q.id, selected: idx, correct }])
  }

  function handleNext() {
    if (isLast) {
      onFinish(answers)
    } else {
      setCurrent((c) => c + 1)
      setSelected(null)
      setShowExplanation(false)
    }
  }

  const choiceLabels = ['A', 'B', 'C', 'D']
  const pct = Math.round(((current) / quiz.length) * 100)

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
        <div className="question-number">Question {current + 1}</div>
        <div className="question-text">{q.question}</div>

        <div className="choices">
          {q.choices.map((choice, idx) => {
            let cls = 'choice-btn'
            if (isAnswered) {
              if (idx === q.answer) cls += ' correct'
              else if (idx === selected) cls += ' incorrect'
            } else if (idx === selected) {
              cls += ' selected'
            }
            return (
              <button
                key={idx}
                className={cls}
                disabled={isAnswered}
                onClick={() => handleChoose(idx)}
              >
                <span className="choice-label">{choiceLabels[idx]}</span>
                <span className="choice-text">{choice}</span>
              </button>
            )
          })}
        </div>

        {showExplanation && (
          <div className="explanation">
            <strong>{selected === q.answer ? '✓ Correct!' : '✗ Incorrect'}</strong>
            {q.explanation}
          </div>
        )}
      </div>

      <div className="nav-row">
        <button className="btn btn-danger" onClick={onQuit}>
          Quit
        </button>
        {isAnswered && (
          <button className="btn btn-primary" onClick={handleNext}>
            {isLast ? 'See Results' : 'Next Question →'}
          </button>
        )}
      </div>
    </>
  )
}

// ── Results Screen ────────────────────────────────────────────────────────────
function ResultsScreen({ quiz, answers, onRestart, onReview, onHome }) {
  const correct = answers.filter((a) => a.correct).length
  const total = answers.length
  const pct = Math.round((correct / total) * 100)
  const passed = pct >= PASS_THRESHOLD

  return (
    <div className="results card">
      <div className={`score-ring ${passed ? 'pass' : 'fail'}`}>
        <div className="score-pct">{pct}%</div>
        <div className="score-label">{passed ? 'PASS' : 'FAIL'}</div>
      </div>

      <h2 className="result-title">{passed ? 'Great work!' : 'Keep studying!'}</h2>
      <p className="result-subtitle">
        {passed
          ? `You scored above the ${PASS_THRESHOLD}% pass threshold.`
          : `You need ${PASS_THRESHOLD}% to pass. Review the explanations and try again.`}
      </p>

      <div className="stats-grid">
        <div className="stat-box">
          <div className="stat-num correct">{correct}</div>
          <div className="stat-desc">Correct</div>
        </div>
        <div className="stat-box">
          <div className="stat-num incorrect">{total - correct}</div>
          <div className="stat-desc">Incorrect</div>
        </div>
        <div className="stat-box">
          <div className="stat-num neutral">{total}</div>
          <div className="stat-desc">Total</div>
        </div>
      </div>

      <div className="result-actions">
        <button className="btn btn-secondary" onClick={onHome}>
          Home
        </button>
        <button className="btn btn-secondary" onClick={onReview}>
          Review Answers
        </button>
        <button className="btn btn-primary" onClick={onRestart}>
          Try Again
        </button>
      </div>
    </div>
  )
}

// ── Review Screen ─────────────────────────────────────────────────────────────
function ReviewScreen({ quiz, answers, onBack }) {
  return (
    <>
      <div className="review-header">
        <button className="btn btn-secondary" onClick={onBack}>
          ← Back to Results
        </button>
        <h2>Answer Review</h2>
      </div>

      {quiz.map((q, idx) => {
        const ans = answers.find((a) => a.questionId === q.id)
        const correct = ans?.correct
        const choiceLabels = ['A', 'B', 'C', 'D']

        return (
          <div className="card review-item" key={q.id}>
            <div className="category-badge">{q.category}</div>
            <span className={`review-result-badge ${correct ? 'correct' : 'incorrect'}`}>
              {correct ? '✓ Correct' : '✗ Incorrect'}
            </span>
            <div className="question-number">Question {idx + 1}</div>
            <div className="question-text">{q.question}</div>

            <div className="choices">
              {q.choices.map((choice, cidx) => {
                let cls = 'choice-btn'
                if (cidx === q.answer) cls += ' correct'
                else if (ans && cidx === ans.selected) cls += ' incorrect'
                return (
                  <button key={cidx} className={cls} disabled>
                    <span className="choice-label">{choiceLabels[cidx]}</span>
                    <span className="choice-text">{choice}</span>
                  </button>
                )
              })}
            </div>

            <div className="explanation">
              <strong>Explanation</strong>
              {q.explanation}
            </div>
          </div>
        )
      })}

      <div className="nav-row">
        <button className="btn btn-secondary" onClick={onBack}>
          ← Back to Results
        </button>
      </div>
    </>
  )
}

// ── App Root ──────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState('home')   // 'home' | 'quiz' | 'results' | 'review'
  const [quiz, setQuiz] = useState([])
  const [answers, setAnswers] = useState([])

  function startQuiz(mode) {
    const pool = mode === MODES.RANDOM20 ? shuffle(questions).slice(0, 20) : questions
    setQuiz(pool)
    setAnswers([])
    setScreen('quiz')
  }

  function handleFinish(ans) {
    setAnswers(ans)
    setScreen('results')
  }

  return (
    <div className="app">
      <div className="header">
        <h1>🤖 GitHub Copilot Cert Prep</h1>
        {screen !== 'home' && (
          <p>GH-300 · {questions.length} practice questions</p>
        )}
      </div>

      {screen === 'home' && (
        <HomeScreen onStart={startQuiz} />
      )}

      {screen === 'quiz' && (
        <QuizScreen
          quiz={quiz}
          onFinish={handleFinish}
          onQuit={() => setScreen('home')}
        />
      )}

      {screen === 'results' && (
        <ResultsScreen
          quiz={quiz}
          answers={answers}
          onRestart={() => startQuiz(quiz.length === 20 ? MODES.RANDOM20 : MODES.ALL)}
          onReview={() => setScreen('review')}
          onHome={() => setScreen('home')}
        />
      )}

      {screen === 'review' && (
        <ReviewScreen
          quiz={quiz}
          answers={answers}
          onBack={() => setScreen('results')}
        />
      )}
    </div>
  )
}
