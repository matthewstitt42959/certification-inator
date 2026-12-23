import { describe, expect, it } from 'vitest'
import { packs } from '../src/packs'
import { correctIndexes, isCorrect } from '../src/lib/quiz'

describe.each(packs)('$code pack', (pack) => {
  it('has unique question ids', () => {
    expect(new Set(pack.questions.map((q) => q.id)).size).toBe(pack.questions.length)
  })

  it.each(pack.questions)('question $id is valid', (q) => {
    const correct = correctIndexes(q)
    expect(q.category && q.question && q.explanation).toBeTruthy()
    expect(new Set(q.choices).size).toBe(q.choices.length)
    expect(new Set(correct).size).toBe(correct.length)
    expect(correct.every((i) => i in q.choices)).toBe(true)
    expect(isCorrect(q, correct)).toBe(true)
  })
})

it.each(['ai-103', 'ab-100'])('links every %s question to an objective and a Microsoft page', (id) => {
  for (const q of packs.find((p) => p.id === id).questions) {
    expect(q.objective).toBeTruthy()
    expect(q.docs.url).toMatch(/^https:\/\/learn\.microsoft\.com\//)
  }
})

it('links every React question to the React or Next.js docs', () => {
  for (const q of packs.find((p) => p.id === 'react').questions) {
    expect(q.objective).toBeTruthy()
    expect(q.docs.url).toMatch(/^https:\/\/(react\.dev|nextjs\.org)\//)
  }
})

it('needs every correct choice, and nothing else, on multi-select questions', () => {
  const q = { answer: [0, 2] }
  expect(isCorrect(q, [2, 0])).toBe(true)
  expect(isCorrect(q, [0])).toBe(false)
  expect(isCorrect(q, [0, 1, 2])).toBe(false)
})
