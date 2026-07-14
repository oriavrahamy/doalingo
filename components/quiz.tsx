"use client"

import { useState, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { generateChallenges, getLessonWords, type Challenge } from "@/lib/words"
import { getHearts, setHearts, addPoints, saveLessonProgress } from "@/lib/storage"
import { Heart, X, Sparkles, ArrowLeft, Check, RefreshCw } from "lucide-react"
import { cn } from "@/lib/utils"

type QuizStatus = "playing" | "correct" | "wrong" | "finished"

export function Quiz({ lessonId }: { lessonId: number }) {
  const router = useRouter()
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [hearts, setHeartsState] = useState(5)
  const [score, setScore] = useState(0)
  const [xp, setXp] = useState(0)
  const [status, setStatus] = useState<QuizStatus>("playing")
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [typedAnswer, setTypedAnswer] = useState("")
  const [correctCount, setCorrectCount] = useState(0)
  const [wrongWords, setWrongWords] = useState<Set<number>>(new Set())

  useEffect(() => {
    const words = getLessonWords(lessonId)
    const chals = generateChallenges(words)
    setChallenges(chals)
    setHeartsState(getHearts())
  }, [lessonId])

  const current = challenges[currentIndex]

  const handleSelect = useCallback((option: string) => {
    if (status !== "playing") return
    setSelectedOption(option)

    if (option === current?.correctAnswer) {
      setStatus("correct")
      setCorrectCount(c => c + 1)
    } else {
      setStatus("wrong")
      const newHearts = hearts - 1
      setHeartsState(newHearts)
      setHearts(newHearts)
      if (current) setWrongWords(prev => new Set(prev).add(current.wordId))
    }
  }, [status, current, hearts])

  const handleTypedSubmit = useCallback(() => {
    if (status !== "playing" || !typedAnswer.trim()) return
    const isCorrect = typedAnswer.trim().toLowerCase() === current?.correctAnswer
    setSelectedOption(typedAnswer)

    if (isCorrect) {
      setStatus("correct")
      setCorrectCount(c => c + 1)
    } else {
      setStatus("wrong")
      const newHearts = hearts - 1
      setHeartsState(newHearts)
      setHearts(newHearts)
      if (current) setWrongWords(prev => new Set(prev).add(current.wordId))
    }
  }, [status, current, typedAnswer, hearts])

  const handleNext = useCallback(() => {
    if (status === "correct") {
      const xpGain = current?.type === "SPELL" ? 15 : 10
      setXp(prev => prev + xpGain)
      addPoints(xpGain)
    }

    if (currentIndex < challenges.length - 1) {
      setCurrentIndex(i => i + 1)
      setStatus("playing")
      setSelectedOption(null)
      setTypedAnswer("")
    } else {
      setStatus("finished")
      const totalChallenges = challenges.length
      const pct = Math.round((correctCount / totalChallenges) * 100)
      const isGood = pct >= 60
      saveLessonProgress(lessonId, {
        completed: isGood,
        bestScore: pct,
        xpEarned: xp + (status === "correct" ? (current?.type === "SPELL" ? 15 : 10) : 0),
      })
    }
  }, [status, currentIndex, challenges.length, correctCount, lessonId, xp, current, hearts])

  const handleRetry = useCallback(() => {
    router.refresh()
  }, [router])

  const handleGoHome = useCallback(() => {
    router.push("/")
  }, [router])

  if (challenges.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-duolingo-green border-t-transparent rounded-full" />
      </div>
    )
  }

  if (status === "finished") {
    const totalChallenges = challenges.length
    const pct = Math.round((correctCount / totalChallenges) * 100)
    const finalXp = xp
    const passed = pct >= 60

    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">{passed ? "🎉" : "😅"}</div>
          <h2 className={cn(
            "text-3xl font-extrabold mb-2",
            passed ? "text-duolingo-green" : "text-duolingo-orange"
          )}>
            {passed ? "כל הכבוד!" : "כמעט!"}
          </h2>
          <p className="text-gray-500 mb-6">
            {passed
              ? "סיימת את השיעור בהצלחה!"
              : "נסה שוב לשפר את התוצאה"}
          </p>

          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="relative w-24 h-24">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="42"
                  fill="none"
                  stroke={passed ? "#58cc02" : "#ff9600"}
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 42}`}
                  strokeDashoffset={`${2 * Math.PI * 42 * (1 - pct / 100)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-extrabold text-gray-700">{pct}%</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-green-50 rounded-xl p-3">
              <div className="text-2xl font-extrabold text-duolingo-green">{correctCount}</div>
              <div className="text-xs text-gray-500">תשובות נכונות</div>
            </div>
            <div className="bg-orange-50 rounded-xl p-3">
              <div className="text-2xl font-extrabold text-duolingo-orange">{finalXp} XP</div>
              <div className="text-xs text-gray-500">נקודות נצברו</div>
            </div>
          </div>

          <div className="flex gap-3">
            {!passed && (
              <button onClick={handleRetry} className="btn-primary flex-1 flex items-center justify-center gap-2">
                <RefreshCw className="w-5 h-5" />
                נסה שוב
              </button>
            )}
            <button onClick={handleGoHome} className="btn-secondary flex-1">
              חזרה לדף הבית
            </button>
          </div>
        </div>
      </div>
    )
  }

  const progress = ((currentIndex) / challenges.length) * 100

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="px-4 py-3 flex items-center gap-4">
        <button
          onClick={() => router.push("/")}
          className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <X className="w-6 h-6 text-gray-400" />
        </button>
        <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-duolingo-green rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center gap-1">
          <Heart className={cn(
            "w-5 h-5",
            hearts <= 0 ? "text-gray-300" : "text-duolingo-red"
          )} />
          <span className={cn(
            "font-bold text-sm",
            hearts <= 0 ? "text-gray-300" : "text-duolingo-red"
          )}>
            {hearts}
          </span>
        </div>
      </header>

      <main className="flex-1 flex flex-col px-6 max-w-lg mx-auto w-full">
        <div className="mb-8">
          <p className="text-xs text-gray-400 font-medium mb-2">
            שאלה {currentIndex + 1} מתוך {challenges.length}
          </p>

          <div className="bg-gray-50 rounded-2xl p-6 text-center">
            <p className="text-xl font-bold text-gray-800 leading-relaxed">
              {current?.question}
            </p>
          </div>
        </div>

        {current?.type === "SPELL" ? (
          <div className="flex flex-col gap-4 flex-1">
            <input
              type="text"
              value={typedAnswer}
              onChange={(e) => setTypedAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleTypedSubmit()
              }}
              placeholder="הקלד את התשובה באנגלית..."
              className={cn(
                "w-full p-4 text-lg text-center border-2 rounded-xl outline-none transition-colors",
                status === "playing"
                  ? "border-gray-200 focus:border-duolingo-green"
                  : status === "correct"
                  ? "border-duolingo-green bg-green-50"
                  : "border-duolingo-red bg-red-50"
              )}
              autoFocus
              dir="ltr"
            />
            {status === "wrong" && (
              <p className="text-duolingo-red text-sm text-center">
                התשובה הנכונה: {current?.correctAnswer}
              </p>
            )}
            <div className="mt-auto pb-6">
              <button
                onClick={handleTypedSubmit}
                disabled={!typedAnswer.trim() || status !== "playing"}
                className="btn-primary w-full disabled:opacity-30 disabled:cursor-not-allowed"
              >
                בדוק
              </button>

              {status !== "playing" && (
                <button onClick={handleNext} className="btn-primary w-full mt-2">
                  {currentIndex < challenges.length - 1 ? "הבא" : "סיום"}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 flex-1">
            {current?.options?.map((option, index) => {
              let bg = "bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              if (status === "correct" && option === current.correctAnswer) {
                bg = "bg-green-50 border-duolingo-green"
              } else if (status === "wrong" && option === selectedOption) {
                bg = "bg-red-50 border-duolingo-red"
              } else if (status === "wrong" && option === current.correctAnswer) {
                bg = "bg-green-50 border-duolingo-green"
              }

              return (
                <button
                  key={index}
                  onClick={() => handleSelect(option)}
                  disabled={status !== "playing"}
                  className={cn(
                    "p-4 rounded-xl border-2 text-center font-medium transition-all duration-200",
                    "active:scale-95 disabled:cursor-default",
                    current?.type === "SELECT" ? "text-lg" : "text-base",
                    bg
                  )}
                >
                  {option}
                </button>
              )
            })}

            {status !== "playing" && (
              <div className="col-span-2 mt-auto pb-6">
                <button onClick={handleNext} className="btn-primary w-full">
                  {currentIndex < challenges.length - 1 ? (
                    <span className="flex items-center justify-center gap-2">
                      המשך <ArrowLeft className="w-5 h-5" />
                    </span>
                  ) : "סיום"}
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
