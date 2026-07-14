"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { generateChallenges, getSubLessonById, type Challenge } from "@/lib/words"
import { getHearts, setHearts, addPoints, saveLessonProgress } from "@/lib/storage"
import { Heart, X, ArrowLeft, RefreshCw, Check, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { playCorrectSound, playWrongSound, playCompleteSound, playButtonSound, playHeartSound } from "@/lib/sound"

type QuizStatus = "playing" | "correct" | "wrong" | "finished"

function Confetti() {
  const colors = ["#58cc02", "#1cb0f6", "#ff4b4b", "#ff9600", "#ffc800", "#ce82ff"]
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    color: colors[Math.floor(Math.random() * colors.length)],
    delay: `${Math.random() * 2}s`,
    size: `${6 + Math.random() * 8}px`,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {pieces.map(p => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            top: "-10px",
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
          }}
        />
      ))}
    </div>
  )
}

function Mascot({ emotion }: { emotion: "happy" | "sad" | "thinking" | "celebrate" }) {
  const emojis = {
    happy: "😊",
    sad: "😅",
    thinking: "🤔",
    celebrate: "🎉",
  }

  return (
    <div className="flex flex-col items-center mb-4 animate-bounce">
      <span className="text-5xl">{emojis[emotion]}</span>
    </div>
  )
}

export function Quiz({ subLessonId }: { subLessonId: number }) {
  const router = useRouter()
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [hearts, setHeartsState] = useState(5)
  const [xp, setXp] = useState(0)
  const [status, setStatus] = useState<QuizStatus>("playing")
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [typedAnswer, setTypedAnswer] = useState("")
  const [correctCount, setCorrectCount] = useState(0)
  const [wrongWords, setWrongWords] = useState<Set<number>>(new Set())
  const [xpFloat, setXpFloat] = useState(0)
  const [showXpFloat, setShowXpFloat] = useState(false)
  const [heartPulse, setHeartPulse] = useState(false)
  const [mascotEmotion, setMascotEmotion] = useState<"happy" | "sad" | "thinking" | "celebrate">("thinking")
  const [slideKey, setSlideKey] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const sub = getSubLessonById(subLessonId)
    if (sub) {
      const chals = generateChallenges(sub.words)
      setChallenges(chals)
    }
    setHeartsState(getHearts())
  }, [subLessonId])

  const current = challenges[currentIndex]

  useEffect(() => {
    if (inputRef.current && (current?.type === "SPELL" || current?.type === "SENTENCE")) {
      inputRef.current.focus()
    }
  }, [currentIndex, current?.type])

  const handleSelect = useCallback((option: string) => {
    if (status !== "playing") return
    playButtonSound()
    setSelectedOption(option)

    if (option === current?.correctAnswer) {
      playCorrectSound()
      setStatus("correct")
      setCorrectCount(c => c + 1)
      setMascotEmotion("happy")
    } else {
      playWrongSound()
      playHeartSound()
      setStatus("wrong")
      const newHearts = hearts - 1
      setHeartsState(newHearts)
      setHearts(newHearts)
      setHeartPulse(true)
      setTimeout(() => setHeartPulse(false), 300)
      if (current) setWrongWords(prev => new Set(prev).add(current.wordId))
      setMascotEmotion("sad")
    }
  }, [status, current, hearts])

  const handleTypedSubmit = useCallback(() => {
    if (status !== "playing" || !typedAnswer.trim()) return
    const isCorrect = typedAnswer.trim().toLowerCase() === current?.correctAnswer
    setSelectedOption(typedAnswer)

    if (isCorrect) {
      playCorrectSound()
      setStatus("correct")
      setCorrectCount(c => c + 1)
      setMascotEmotion("happy")
    } else {
      playWrongSound()
      playHeartSound()
      setStatus("wrong")
      const newHearts = hearts - 1
      setHeartsState(newHearts)
      setHearts(newHearts)
      setHeartPulse(true)
      setTimeout(() => setHeartPulse(false), 300)
      if (current) setWrongWords(prev => new Set(prev).add(current.wordId))
      setMascotEmotion("sad")
    }
  }, [status, current, typedAnswer, hearts])

  const handleNext = useCallback(() => {
    if (status === "correct") {
      const xpGain = current?.type === "SPELL" || current?.type === "SENTENCE" ? 15 : 10
      setXp(prev => prev + xpGain)
      addPoints(xpGain)
      setXpFloat(xpGain)
      setShowXpFloat(true)
      setTimeout(() => setShowXpFloat(false), 800)
    }

    if (currentIndex < challenges.length - 1) {
      setCurrentIndex(i => i + 1)
      setStatus("playing")
      setSelectedOption(null)
      setTypedAnswer("")
      setMascotEmotion("thinking")
      setSlideKey(k => k + 1)
    } else {
      playCompleteSound()
      setStatus("finished")
      const finalCorrect = correctCount
      const finalXp = xp
      const totalChallenges = challenges.length
      const pct = Math.round((finalCorrect / totalChallenges) * 100)
      const isGood = pct >= 60
      saveLessonProgress(subLessonId, {
        completed: isGood,
        bestScore: pct,
        xpEarned: finalXp + (status === "correct" ? (current?.type === "SPELL" || current?.type === "SENTENCE" ? 15 : 10) : 0),
      })
    }
  }, [status, currentIndex, challenges.length, correctCount, subLessonId, xp, current, hearts])

  const handleRetry = useCallback(() => {
    router.refresh()
  }, [router])

  const handleGoHome = useCallback(() => {
    router.push("/")
  }, [router])

  if (challenges.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-duolingo-green/5 to-white">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin w-12 h-12 border-4 border-duolingo-green border-t-transparent rounded-full" />
          <p className="text-gray-500 animate-pulse">טוען שאלות...</p>
        </div>
      </div>
    )
  }

  if (status === "finished") {
    const totalChallenges = challenges.length
    const pct = Math.round((correctCount / totalChallenges) * 100)
    const finalXp = xp
    const passed = pct >= 60

    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {passed && <Confetti />}
        <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full text-center animate-slide-up relative z-10 border-2 border-gray-100">
          <div className="text-7xl mb-4 animate-pop-in">
            {passed ? "🎉" : "😅"}
          </div>
          <Mascot emotion={passed ? "celebrate" : "sad"} />
          <h2 className={cn(
            "text-3xl font-extrabold mb-2",
            passed ? "text-duolingo-green" : "text-duolingo-orange"
          )}>
            {passed ? "כל הכבוד!" : "כמעט!"}
          </h2>
          <p className="text-gray-500 mb-6 text-lg">
            {passed
              ? "סיימת את תת-השיעור בהצלחה!"
              : "נסה שוב לשפר את התוצאה"}
          </p>

          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="relative w-28 h-28">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="circleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#58cc02" />
                    <stop offset="100%" stopColor="#46a302" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="42" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="42"
                  fill="none"
                  stroke={passed ? "url(#circleGrad)" : "#ff9600"}
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 42}`}
                  strokeDashoffset={`${2 * Math.PI * 42 * (1 - pct / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-extrabold text-gray-700">{pct}%</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <div className="text-2xl font-extrabold text-duolingo-green">{correctCount}</div>
              <div className="text-xs text-gray-500">תשובות נכונות</div>
            </div>
            <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
              <div className="text-2xl font-extrabold text-duolingo-orange">{finalXp} XP</div>
              <div className="text-xs text-gray-500">נקודות נצברו</div>
            </div>
          </div>

          <div className="flex gap-3">
            {!passed && (
              <button onClick={handleRetry} className="btn-primary flex-1 flex items-center justify-center gap-2 ai">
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
      <header className="px-4 py-3 flex items-center gap-4 bg-white border-b border-gray-100">
        <button
          onClick={() => router.push("/")}
          className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <X className="w-6 h-6 text-gray-400" />
        </button>
        <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden shadow-inner">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-700 ease-out",
              status === "correct" ? "animate-progress-glow" : "",
              "bg-gradient-to-r from-duolingo-green to-duolingo-green-dark"
            )}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center gap-1.5">
          <Heart className={cn(
            "w-5 h-5 transition-all duration-200",
            hearts <= 0 ? "text-gray-300" : "text-duolingo-red",
            heartPulse ? "animate-heart-pulse" : ""
          )} />
          <span className={cn(
            "font-bold text-sm",
            hearts <= 0 ? "text-gray-300" : "text-duolingo-red"
          )}>
            {hearts}
          </span>
        </div>
      </header>

      <main className="flex-1 flex flex-col px-6 max-w-lg mx-auto w-full py-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-gray-400 font-medium bg-gray-100 px-2.5 py-1 rounded-full">
              {currentIndex + 1} / {challenges.length}
            </span>
            <span className="text-xs text-duolingo-orange font-bold bg-orange-50 px-2.5 py-1 rounded-full">
              +{xp} XP
            </span>
          </div>

          {current?.type === "SENTENCE" ? (
            <div key={slideKey} className="animate-slide-up">
              <Mascot emotion="thinking" />
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 text-center border-2 border-blue-100">
                <p className="text-lg font-bold text-gray-800 leading-relaxed whitespace-pre-line">
                  {current?.question.split("\n").map((line, i) => {
                    if (line.startsWith("תרגום:")) {
                      return (
                        <span key={i} className="block text-sm text-gray-400 font-normal mt-2">
                          {line}
                        </span>
                      )
                    }
                    if (line.includes("______")) {
                      const parts = line.split("______")
                      return (
                        <span key={i}>
                          {parts[0]}<span className="text-duolingo-green font-extrabold text-2xl border-b-4 border-duolingo-green mx-1">______</span>{parts[1]}
                        </span>
                      )
                    }
                    return <span key={i}>{line}</span>
                  })}
                </p>
              </div>
            </div>
          ) : (
            <div key={slideKey} className="animate-slide-up">
              <Mascot emotion={currentIndex === 0 ? "happy" : mascotEmotion} />
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 text-center border-2 border-gray-100 shadow-sm">
                <p className="text-xl font-bold text-gray-800 leading-relaxed">
                  {current?.question}
                </p>
              </div>
            </div>
          )}
        </div>

        {showXpFloat && (
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-40">
            <div className="animate-float-up flex items-center gap-2 bg-duolingo-green text-white font-extrabold text-2xl px-5 py-3 rounded-2xl shadow-lg">
              <Sparkles className="w-6 h-6" />
              +{xpFloat} XP
            </div>
          </div>
        )}

        {current?.type === "SPELL" || current?.type === "SENTENCE" ? (
          <div key={slideKey} className="flex flex-col gap-4 flex-1 animate-slide-up">
            <input
              ref={inputRef}
              type="text"
              value={typedAnswer}
              onChange={(e) => setTypedAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleTypedSubmit()
              }}
              placeholder="הקלד את התשובה באנגלית..."
              className={cn(
                "w-full p-5 text-xl text-center border-2 rounded-2xl outline-none transition-all duration-300",
                "focus:shadow-lg",
                status === "playing"
                  ? "border-gray-200 focus:border-duolingo-green focus:shadow-duolingo-green/20"
                  : status === "correct"
                  ? "border-duolingo-green bg-green-50 shadow-green-100"
                  : "border-duolingo-red bg-red-50 shadow-red-100"
              )}
              autoFocus
              dir="ltr"
            />
            {status === "wrong" && (
              <div className="animate-shake text-center">
                <p className="text-duolingo-red font-bold text-base mb-1">
                  ❌ התשובה הנכונה:
                </p>
                <p className="text-duolingo-green font-extrabold text-xl bg-green-50 inline-block px-4 py-1 rounded-lg">
                  {current?.correctAnswer}
                </p>
              </div>
            )}
            {status === "correct" && (
              <div className="text-center animate-pop-in">
                <p className="text-duolingo-green font-bold text-lg flex items-center justify-center gap-2">
                  <Check className="w-6 h-6" />
                  נכון!
                </p>
              </div>
            )}
            <div className="mt-auto pb-6">
              {status === "playing" && (
                <button
                  onClick={handleTypedSubmit}
                  disabled={!typedAnswer.trim()}
                  className="btn-primary w-full disabled:opacity-30 disabled:cursor-not-allowed disabled:scale-100 text-xl py-4"
                >
                  בדוק
                </button>
              )}
              {status !== "playing" && (
                <button onClick={handleNext} className="btn-primary w-full text-xl py-4 animate-pop-in">
                  {currentIndex < challenges.length - 1 ? (
                    <span className="flex items-center justify-center gap-2">
                      המשך <ArrowLeft className="w-5 h-5" />
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      סיום <Sparkles className="w-5 h-5" />
                    </span>
                  )}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div key={slideKey} className="grid grid-cols-2 gap-3 flex-1 animate-slide-up">
            {current?.options?.map((option, index) => {
              let bg = "bg-white border-gray-200 hover:border-gray-400 hover:bg-gray-50 hover:shadow-md"
              let ring = ""
              if (status === "correct" && option === current.correctAnswer) {
                bg = "bg-green-50 border-duolingo-green shadow-lg shadow-green-100"
                ring = "ring-2 ring-duolingo-green/30"
              } else if (status === "wrong" && option === selectedOption) {
                bg = "bg-red-50 border-duolingo-red shadow-lg shadow-red-100"
              } else if (status === "wrong" && option === current.correctAnswer) {
                bg = "bg-green-50 border-duolingo-green"
                ring = "ring-2 ring-duolingo-green/30"
              }

              return (
                <button
                  key={index}
                  onClick={() => handleSelect(option)}
                  disabled={status !== "playing"}
                  className={cn(
                    "p-5 rounded-2xl border-2 text-center font-medium transition-all duration-200",
                    "active:scale-[0.97] disabled:cursor-default",
                    current?.type === "SELECT" ? "text-lg" : "text-base",
                    bg, ring
                  )}
                >
                  {option}
                </button>
              )
            })}

            {status !== "playing" && (
              <div className="col-span-2 mt-4 pb-6">
                <div className="text-center mb-3">
                  {status === "correct" ? (
                    <p className="text-duolingo-green font-bold text-lg flex items-center justify-center gap-2 animate-pop-in">
                      <Check className="w-6 h-6" />
                      נכון!
                    </p>
                  ) : (
                    <p className="text-duolingo-red font-bold text-base animate-shake">
                      ❌ לא נכון
                    </p>
                  )}
                </div>
                <button onClick={handleNext} className="btn-primary w-full text-lg py-4 animate-pop-in">
                  {currentIndex < challenges.length - 1 ? (
                    <span className="flex items-center justify-center gap-2">
                      המשך <ArrowLeft className="w-5 h-5" />
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      סיום <Sparkles className="w-5 h-5" />
                    </span>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
