const HEARTS_KEY = "doalingo_hearts"
const POINTS_KEY = "doalingo_points"
const LESSON_PROGRESS_KEY = "doalingo_lesson_progress"

export type LessonProgress = {
  completed: boolean
  bestScore: number
  xpEarned: number
}

export function getHearts(): number {
  if (typeof window === "undefined") return 5
  const val = localStorage.getItem(HEARTS_KEY)
  return val ? parseInt(val, 10) : 5
}

export function setHearts(hearts: number): void {
  localStorage.setItem(HEARTS_KEY, String(Math.max(0, hearts)))
}

export function getPoints(): number {
  if (typeof window === "undefined") return 0
  const val = localStorage.getItem(POINTS_KEY)
  return val ? parseInt(val, 10) : 0
}

export function setPoints(points: number): void {
  localStorage.setItem(POINTS_KEY, String(points))
}

export function addPoints(points: number): number {
  const current = getPoints()
  const total = current + points
  setPoints(total)
  return total
}

export function getLessonProgress(lessonId: number): LessonProgress | null {
  if (typeof window === "undefined") return null
  const data = localStorage.getItem(LESSON_PROGRESS_KEY)
  if (!data) return null
  const all = JSON.parse(data) as Record<string, LessonProgress>
  return all[String(lessonId)] ?? null
}

export function saveLessonProgress(
  lessonId: number,
  progress: LessonProgress
): void {
  const data = localStorage.getItem(LESSON_PROGRESS_KEY)
  const all: Record<string, LessonProgress> = data ? JSON.parse(data) : {}
  const existing = all[String(lessonId)]
  if (existing) {
    existing.completed = existing.completed || progress.completed
    existing.bestScore = Math.max(existing.bestScore, progress.bestScore)
    existing.xpEarned = Math.max(existing.xpEarned, progress.xpEarned)
  } else {
    all[String(lessonId)] = progress
  }
  localStorage.setItem(LESSON_PROGRESS_KEY, JSON.stringify(all))
}

export function getAllLessonProgress(): Record<string, LessonProgress> {
  if (typeof window === "undefined") return {}
  const data = localStorage.getItem(LESSON_PROGRESS_KEY)
  return data ? JSON.parse(data) : {}
}

export function getTotalXp(): number {
  const all = getAllLessonProgress()
  return Object.values(all).reduce((sum, p) => sum + p.xpEarned, 0)
}
