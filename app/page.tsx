"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { getLessonGroups, type LessonGroup } from "@/lib/words"
import { getAllLessonProgress, getTotalXp } from "@/lib/storage"
import { Heart, Trophy, Sparkles, ChevronLeft, ChevronDown, ChevronUp, BookOpen } from "lucide-react"

export default function Home() {
  const router = useRouter()
  const [groups, setGroups] = useState<LessonGroup[]>([])
  const [progress, setProgress] = useState<Record<string, { completed: boolean; bestScore: number; xpEarned: number }>>({})
  const [totalXp, setTotalXp] = useState(0)
  const [hearts, setHeartsState] = useState(5)
  const [expandedLetters, setExpandedLetters] = useState<Set<string>>(new Set())

  useEffect(() => {
    setGroups(getLessonGroups())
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

  const startSubLesson = (subLessonId: number) => {
    router.push(`/lesson/${subLessonId}`)
  }

  const toggleLetter = (letter: string) => {
    setExpandedLetters(prev => {
      const next = new Set(prev)
      if (next.has(letter)) next.delete(letter)
      else next.add(letter)
      return next
    })
  }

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
          <h1 className="text-3xl font-extrabold text-gray-800 mb-2">
            שלום אריאל 👋 ברוכים הבאים לדואלינגו
          </h1>
          <p className="text-gray-500 text-lg">נוצר על ידי אורי אברהם ישרזדה</p>
        </div>

        <div className="space-y-3">
          {groups.map((group) => {
            const isExpanded = expandedLetters.has(group.letter)
            const completedInGroup = group.subLessons.filter(
              s => progress[String(s.id)]?.completed
            ).length

            return (
              <div key={group.letter} className="bg-white rounded-2xl shadow-sm border-2 border-gray-100 overflow-hidden">
                <button
                  onClick={() => toggleLetter(group.letter)}
                  className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-duolingo-green to-duolingo-green-dark flex items-center justify-center shadow-md">
                      <span className="text-2xl font-extrabold text-white">{group.letter}</span>
                    </div>
                    <div className="text-right">
                      <h3 className="font-bold text-lg text-gray-800">
                        האות {group.letter}
                      </h3>
                      <p className="text-sm text-gray-400">
                        {group.subLessons.length} תתי-שיעורים · {completedInGroup}/{group.subLessons.length} הושלמו
                      </p>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 space-y-2">
                    {group.subLessons.map((sub) => {
                      const prog = progress[String(sub.id)]
                      const isCompleted = prog?.completed ?? false
                      const bestScore = prog?.bestScore ?? 0
                      const xp = prog?.xpEarned ?? 0

                      return (
                        <button
                          key={sub.id}
                          onClick={() => startSubLesson(sub.id)}
                          className="w-full bg-gray-50 rounded-xl p-3 flex items-center justify-between hover:bg-gray-100 transition-all active:scale-[0.98] group border border-gray-200"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              isCompleted
                                ? "bg-duolingo-green/10 text-duolingo-green"
                                : "bg-white text-gray-400 border border-gray-200"
                            }`}>
                              <BookOpen className="w-5 h-5" />
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-sm text-gray-700">
                                {sub.words.map(w => w.english).join(", ")}
                              </p>
                              <p className="text-xs text-gray-400">
                                {sub.words.length} מילים {isCompleted && `· ${xp} XP`}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {isCompleted && (
                              <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
                                <Sparkles className="w-3 h-3 text-duolingo-green" />
                                <span className="text-xs font-bold text-duolingo-green">{bestScore}%</span>
                              </div>
                            )}
                            <ChevronLeft className="w-4 h-4 text-gray-300 group-hover:text-duolingo-green transition-colors" />
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}
