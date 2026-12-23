import { expect, it } from 'vitest'
import { categoryStats, dueQuestions, recordAnswer, recordTutorUse } from '../src/lib/progress'

const DAY = 24 * 60 * 60 * 1000
const pack = { id: 'p', questions: [{ id: 1, category: 'A' }, { id: 2, category: 'A' }] }
const dueIds = (progress, now) => dueQuestions(pack, progress, now).map((q) => q.id)

it('brings a missed question back right away and ignores unseen ones', () => {
  expect(dueIds(recordAnswer({}, 'p:1', { correct: false, now: 0 }), 0)).toEqual([1])
})

it('waits longer after each correct answer', () => {
  let p = recordAnswer({}, 'p:1', { correct: true, now: 0 })
  expect(p['p:1'].due).toBe(DAY)
  p = recordAnswer(p, 'p:1', { correct: true, now: DAY })
  expect(p['p:1'].due).toBe(4 * DAY)
})

it('brings a question back the next day if the tutor helped', () => {
  const solid = { 'p:1': { box: 3, due: 0, lastCorrect: true } }
  expect(recordAnswer(solid, 'p:1', { correct: true, askedTutor: true, now: 0 })['p:1'].due).toBe(DAY)
  const answered = recordAnswer(solid, 'p:1', { correct: true, now: 0 })
  expect(recordTutorUse(answered, 'p:1', 0)['p:1']).toMatchObject({ box: 1, due: DAY })
})

it('keeps a missed question due when the student then asks the tutor', () => {
  const missed = recordAnswer({}, 'p:1', { correct: false, now: 0 })
  expect(dueIds(recordTutorUse(missed, 'p:1', 0), 0)).toEqual([1])
})

it('counts the last result per category', () => {
  const p = recordAnswer({}, 'p:1', { correct: true })
  expect(categoryStats(pack, p)).toEqual([{ name: 'A', total: 2, correct: 1 }])
})
