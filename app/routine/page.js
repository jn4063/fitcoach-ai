'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const INTENSITY_OPTIONS = [
  { value: 'easy', label: '😊 쉬웠어요' },
  { value: 'normal', label: '😐 적당해요' },
  { value: 'hard', label: '😤 힘들었어요' },
]

function parseLines(text) {
  return text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0)
    .map((l) => ({
      text: l,
      isExercise: /\d+세트/.test(l),
    }))
}

function getTodayString() {
  return new Date().toISOString().split('T')[0]
}

function CheckIcon() {
  return (
    <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden>
      <path
        d="M1 4L4 7L9 1"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function RoutinePage() {
  const [lines, setLines] = useState([])
  const [hasRoutine, setHasRoutine] = useState(null) // null = loading
  const [checked, setChecked] = useState({})
  const [intensity, setIntensity] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem('fitcoach_routine')
    if (!raw) {
      setHasRoutine(false)
      return
    }
    setHasRoutine(true)
    setLines(parseLines(raw))
  }, [])

  const exerciseIndices = lines.reduce((acc, l, i) => {
    if (l.isExercise) acc.push(i)
    return acc
  }, [])

  const checkedCount = exerciseIndices.filter((i) => checked[i]).length
  const allChecked = exerciseIndices.length > 0 && checkedCount === exerciseIndices.length
  const progress = exerciseIndices.length > 0 ? (checkedCount / exerciseIndices.length) * 100 : 0

  function toggleCheck(i) {
    setChecked((prev) => ({ ...prev, [i]: !prev[i] }))
  }

  function handleComplete() {
    const today = getTodayString()
    let arr = []
    try {
      const raw = localStorage.getItem('fitcoach_weekly')
      if (raw) arr = JSON.parse(raw)
      if (!Array.isArray(arr)) arr = []
    } catch {}
    arr.push({ date: today, completed: true, intensity })
    localStorage.setItem('fitcoach_weekly', JSON.stringify(arr))
    setDone(true)
  }

  // 완료 화면
  if (done) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-4 text-center gap-5"
        style={{ backgroundColor: '#0f0f0f' }}
      >
        <span className="text-7xl">🎉</span>
        <h1 className="text-orange-500 text-3xl font-bold">오늘 운동 완료!</h1>
        <p className="text-zinc-300 text-lg">수고했어요 🎉</p>
        <Link
          href="/home"
          className="mt-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-8 py-3 rounded-xl transition-colors"
        >
          홈으로 돌아가기
        </Link>
      </div>
    )
  }

  // 로딩 중
  if (hasRoutine === null) return null

  return (
    <div className="min-h-screen px-4 py-6" style={{ backgroundColor: '#0f0f0f' }}>
      <div className="max-w-lg mx-auto space-y-5">

        {/* 헤더 */}
        <div className="flex items-center gap-3">
          <Link
            href="/home"
            className="text-zinc-400 hover:text-white transition-colors text-sm px-2 py-1 rounded-lg hover:bg-zinc-800"
          >
            ← 홈으로
          </Link>
          <h1 className="text-white font-bold text-lg">오늘의 루틴 📋</h1>
        </div>

        {/* 루틴 없음 */}
        {!hasRoutine ? (
          <div
            className="rounded-2xl p-10 text-center border space-y-5"
            style={{ backgroundColor: '#1a1a1a', borderColor: '#2a2a2a' }}
          >
            <span className="text-5xl block">💬</span>
            <p className="text-zinc-300 text-base leading-relaxed">
              아직 루틴이 없어요!<br />
              AI 채팅에서 루틴을 요청해보세요.
            </p>
            <Link
              href="/chat"
              className="inline-block bg-orange-500 hover:bg-orange-400 text-white font-bold px-6 py-3 rounded-xl transition-colors"
            >
              AI에게 루틴 요청하기
            </Link>
          </div>
        ) : (
          <>
            {/* 진행률 바 */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-orange-500 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-zinc-400 text-xs shrink-0 tabular-nums">
                {checkedCount} / {exerciseIndices.length}
              </span>
            </div>

            {/* 루틴 목록 카드 */}
            <div
              className="rounded-2xl p-5 border divide-y"
              style={{ backgroundColor: '#1a1a1a', borderColor: '#2a2a2a', divideColor: '#2a2a2a' }}
            >
              {lines.map((line, i) =>
                line.isExercise ? (
                  // 운동 항목 (체크 가능)
                  <button
                    key={i}
                    onClick={() => toggleCheck(i)}
                    className={`w-full flex items-center gap-3 py-3 text-left transition-opacity ${
                      checked[i] ? 'opacity-40' : 'opacity-100'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${
                        checked[i]
                          ? 'bg-orange-500 border-orange-500'
                          : 'border-zinc-600'
                      }`}
                    >
                      {checked[i] && <CheckIcon />}
                    </div>
                    <span
                      className={`text-sm text-zinc-200 leading-snug ${
                        checked[i] ? 'line-through' : ''
                      }`}
                    >
                      {line.text}
                    </span>
                  </button>
                ) : (
                  // 섹션 헤더 / 메모 (체크 불가)
                  <p key={i} className="text-zinc-500 text-xs font-medium py-3 uppercase tracking-wide">
                    {line.text}
                  </p>
                )
              )}
            </div>

            {/* 체감 강도 선택 (모두 체크 시 표시) */}
            {allChecked && (
              <div
                className="rounded-2xl p-5 border space-y-4"
                style={{ backgroundColor: '#1a1a1a', borderColor: '#2a2a2a' }}
              >
                <p className="text-zinc-200 font-semibold text-sm text-center">
                  오늘 운동 체감 강도는?
                </p>
                <div className="flex gap-2 sm:gap-3">
                  {INTENSITY_OPTIONS.map(({ value, label }) => (
                    <button
                      key={value}
                      onClick={() => setIntensity(value)}
                      className={`flex-1 py-3 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                        intensity === value
                          ? 'bg-orange-500 text-white'
                          : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {intensity && (
                  <button
                    onClick={handleComplete}
                    className="w-full bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-white font-bold py-4 rounded-xl transition-colors"
                  >
                    오늘 운동 완료!
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
