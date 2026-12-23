export const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

export const correctIndexes = (q) => (Array.isArray(q.answer) ? q.answer : [q.answer])
export const isMulti = (q) => Array.isArray(q.answer)

export function isCorrect(q, selected) {
  const correct = correctIndexes(q)
  return selected.length === correct.length && correct.every((i) => selected.includes(i))
}

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
