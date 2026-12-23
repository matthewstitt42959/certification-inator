// Spaced repetition: each correct answer moves a question up a box, and higher
// boxes wait longer before the question comes back. A miss sends it to box 0.
const DAY = 24 * 60 * 60 * 1000
const WAIT_DAYS = [0, 1, 3, 7, 14, 30]
const STORAGE_KEY = 'certification-inator:progress'

export const questionKey = (packId, questionId) => `${packId}:${questionId}`

export function recordAnswer(progress, key, { correct, askedTutor = false, now = Date.now() }) {
  const box = progress[key]?.box ?? 0
  let next = correct ? Math.min(box + 1, WAIT_DAYS.length - 1) : 0
  // Needing the tutor means it isn't solid yet, so bring it back tomorrow.
  if (askedTutor) next = Math.min(next, 1)
  return { ...progress, [key]: { box: next, due: now + WAIT_DAYS[next] * DAY, lastCorrect: correct } }
}

// Asking the tutor after answering also brings the question back sooner.
export function recordTutorUse(progress, key, now = Date.now()) {
  const entry = progress[key]
  if (!entry) return progress
  return {
    ...progress,
    [key]: { ...entry, box: Math.min(entry.box, 1), due: Math.min(entry.due, now + DAY) },
  }
}

export function dueQuestions(pack, progress, now = Date.now()) {
  return pack.questions.filter((q) => {
    const entry = progress[questionKey(pack.id, q.id)]
    return entry && entry.due <= now
  })
}

export function categoryStats(pack, progress) {
  const stats = new Map()
  for (const q of pack.questions) {
    const s = stats.get(q.category) ?? { name: q.category, total: 0, correct: 0 }
    s.total += 1
    if (progress[questionKey(pack.id, q.id)]?.lastCorrect) s.correct += 1
    stats.set(q.category, s)
  }
  return [...stats.values()]
}

export function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}
  } catch {
    return {}
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Storage can be full or blocked. The quiz still works without saved progress.
  }
}
