"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { getTotalLessons, getLessonWords } from "@/lib/words"
import { getAllLessonProgress, getTotalXp } from "@/lib/storage"
import { Heart, Trophy, Sparkles, ChevronLeft, ChevronRight } from "lucide-react"

export default function Home() {
  const router = useRouter()
  const [progress, setProgress] = useState<Record<string, { completed: boolean; bestScore: number; xpEarned: number }>>({})
  const [totalXp, setTotalXp] = useState(0)
  const [hearts, setHeartsState] = useState(5)
  const totalLessons = getTotalLessons()
  const [currentPage, setCurrentPage] = useState(0)
  const lessonsPerPage = 5
  const totalPages = Math.ceil(totalLessons / lessonsPerPage)

  useEffect(() => {
    const load = () => {
      setProgress(getAllLessonProgress())
      setTotalXp(getTotalXp())
      const h = localStorage.getItem("doalingo_hearts")
      setHeartsState(h ? parseInt(h, 10) : 5)
    }
    load()
    const interval = setInterval(load, 1000)
    return () => clearInterval(interval)
  }, [])

  const startLesson = (index: number) => {
    router.push(`/lesson/${index}`)
  }

  const pageStart = currentPage * lessonsPerPage
  const pageEnd = pageStart + lessonsPerPage
  const visibleLessons = Array.from({ length: totalLessons }, (_, i) => i).slice(pageStart, pageEnd)

  return (
    <div className="min-h-screen bg-gradient-to-b from-duolingo-green/10 to-white">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-extrabold text-duolingo-green">Doalingo</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-orange-50 px-3 py-1.5 rounded-full">
              <Trophy className="w-4 h-4 text-duolingo-orange" />
              <span className="font-bold text-sm text-duolingo-orange">{totalXp}</span>
            </div>
            <div className="flex items-center gap-1 bg-red-50 px-3 py-1.5 rounded-full">
              <Heart className="w-4 h-4 text-duolingo-red" />
              <span className="font-bold text-sm text-duolingo-red">{hearts}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">ברוכים הבאים ל-Doalingo!</h1>
          <p className="text-gray-500 text-lg">למד אנגלית בקלות ובכיף</p>
        </div>

        <div className="grid gap-3">
          {visibleLessons.map((lessonIndex) => {
            const lessonWords = getLessonWords(lessonIndex)
            const prog = progress[String(lessonIndex)]
            const isCompleted = prog?.completed ?? false
            const bestScore = prog?.bestScore ?? 0
            const xp = prog?.xpEarned ?? 0

            return (
              <button
                key={lessonIndex}
                onClick={() => startLesson(lessonIndex)}
                className="bg-white rounded-2xl p-4 shadow-sm border-2 border-gray-100 hover:border-duolingo-green/50 hover:shadow-md transition-all duration-200 text-right active:scale-[0.98] group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold ${
                      isCompleted
                        ? "bg-duolingo-green/10 text-duolingo-green"
                        : "bg-gray-100 text-gray-400"
                    }`}>
                      {lessonIndex + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg">
                        שיעור {lessonIndex + 1}
                      </h3>
                      <p className="text-sm text-gray-400">
                        {lessonWords.length} מילים
                        {isCompleted && ` · ${xp} XP`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {isCompleted && (
                      <div className="flex items-center gap-1 bg-green-50 px-2.5 py-1 rounded-full">
                        <Sparkles className="w-3.5 h-3.5 text-duolingo-green" />
                        <span className="text-xs font-bold text-duolingo-green">{bestScore}%</span>
                      </div>
                    )}
                    <ChevronLeft className="w-5 h-5 text-gray-300 group-hover:text-duolingo-green transition-colors" />
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
              disabled={currentPage === 0}
              className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <span className="text-gray-500 text-sm">
              עמוד {currentPage + 1} מתוך {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={currentPage >= totalPages - 1}
              className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
