'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const DAILY_GOAL_KCAL = 1800

function CircularProgress({ value, max }) {
  const pct = Math.min((value / max) * 100, 100)

  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: 108, height: 108 }}>
      {/* 바깥 원: conic-gradient로 진행률 표시 */}
      <div
        className="rounded-full"
        style={{
          width: 108,
          height: 108,
          background: `conic-gradient(from -90deg, #f97316 ${pct}%, #3f3f46 0%)`,
        }}
      />
      {/* 안쪽 원: 도넛 효과 */}
      <div
        className="absolute rounded-full flex flex-col items-center justify-center"
        style={{ width: 78, height: 78, backgroundColor: '#1a1a1a' }}
      >
        <span className="text-orange-500 text-lg font-bold leading-none">{Math.round(pct)}%</span>
      </div>
    </div>
  )
}

function getRoutineSummary(routineText) {
  if (!routineText) return null
  const lines = routineText
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && /\d+세트/.test(l))
    .slice(0, 3)
  return lines.length > 0 ? lines : null
}

function formatKoreanDate() {
  return new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })
}

export default function HomePage() {
  const router = useRouter()
  const [profile, setProfile] = useState(null)
  const [routine, setRoutine] = useState(null)
  const [calories, setCalories] = useState(0)
  const [weeklyDone, setWeeklyDone] = useState(0)

  useEffect(() => {
    const raw = localStorage.getItem('fitcoach_profile')
    if (!raw) {
      router.replace('/')
      return
    }
    setProfile(JSON.parse(raw))

    setRoutine(localStorage.getItem('fitcoach_routine') || null)

    const cal = parseInt(localStorage.getItem('fitcoach_today_calories') || '0', 10)
    setCalories(isNaN(cal) ? 0 : cal)

    const weeklyRaw = localStorage.getItem('fitcoach_weekly')
    if (weeklyRaw) {
      try {
        const arr = JSON.parse(weeklyRaw)
        if (Array.isArray(arr)) {
          setWeeklyDone(arr.filter((d) => d === true || d?.completed === true).length)
        }
      } catch {}
    }
  }, [])

  if (!profile) return null

  const routineSummary = getRoutineSummary(routine)
  const remaining = Math.max(DAILY_GOAL_KCAL - calories, 0)

  return (
    <div className="min-h-screen px-4 py-8" style={{ backgroundColor: '#0f0f0f' }}>
      <div className="max-w-2xl mx-auto space-y-6">

        {/* 상단 헤더 */}
        <div>
          <h1 className="text-2xl font-bold text-white">
            {profile.name}님, 오늘도 화이팅! 💪
          </h1>
          <p className="text-zinc-500 text-sm mt-1">{formatKoreanDate()}</p>
        </div>

        {/* 카드 그리드: 모바일 1열, sm 이상 2열 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {/* 카드1: 오늘의 루틴 */}
          <div
            className="rounded-2xl p-5 flex flex-col gap-4 border"
            style={{ backgroundColor: '#1a1a1a', borderColor: '#2a2a2a' }}
          >
            <h2 className="text-zinc-400 font-semibold text-xs uppercase tracking-wider">🏋️ 오늘의 루틴</h2>

            <div className="flex-1">
              {routineSummary ? (
                <ul className="space-y-2">
                  {routineSummary.map((line, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-zinc-200">
                      <span className="text-orange-500 mt-0.5 shrink-0">▸</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-zinc-500 text-sm leading-relaxed">
                  AI에게 루틴을 요청해보세요!
                </p>
              )}
            </div>

            <Link
              href="/routine"
              className="block text-center bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-medium py-2.5 rounded-xl transition-colors"
            >
              루틴 상세보기
            </Link>
          </div>

          {/* 카드2: 오늘 칼로리 */}
          <div
            className="rounded-2xl p-5 flex flex-col gap-4 border"
            style={{ backgroundColor: '#1a1a1a', borderColor: '#2a2a2a' }}
          >
            <h2 className="text-zinc-400 font-semibold text-xs uppercase tracking-wider">🍽️ 오늘 칼로리</h2>

            <div className="flex items-center justify-between flex-1">
              <div className="space-y-1">
                <p className="text-orange-500 text-3xl font-bold leading-none">
                  {calories.toLocaleString()}
                </p>
                <p className="text-zinc-500 text-xs">
                  / {DAILY_GOAL_KCAL.toLocaleString()} kcal
                </p>
                <p className="text-zinc-400 text-xs pt-1">
                  잔여{' '}
                  <span className="text-zinc-200 font-medium">
                    {remaining.toLocaleString()} kcal
                  </span>
                </p>
              </div>
              <CircularProgress value={calories} max={DAILY_GOAL_KCAL} />
            </div>

            <Link
              href="/chat"
              className="block text-center bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-sm font-medium py-2.5 rounded-xl transition-colors"
            >
              식단 기록하기
            </Link>
          </div>

          {/* 카드3: 이번 주 운동 (2열 전체 차지) */}
          <div
            className="sm:col-span-2 rounded-2xl p-5 flex flex-col gap-4 border"
            style={{ backgroundColor: '#1a1a1a', borderColor: '#2a2a2a' }}
          >
            <h2 className="text-zinc-400 font-semibold text-xs uppercase tracking-wider">📅 이번 주 운동</h2>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="shrink-0">
                <span className="text-orange-500 text-3xl font-bold">{weeklyDone}</span>
                <span className="text-zinc-500 text-base font-normal"> / 7일 완료</span>
              </div>

              {/* 요일별 달성 블록 */}
              <div className="flex gap-2 flex-1">
                {['월', '화', '수', '목', '금', '토', '일'].map((day, i) => (
                  <div key={day} className="flex flex-col items-center gap-1 flex-1">
                    <div
                      className={`w-full h-8 rounded-lg transition-colors ${
                        i < weeklyDone ? 'bg-orange-500' : 'bg-zinc-800'
                      }`}
                    />
                    <span className="text-zinc-600 text-xs">{day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* 하단 버튼 */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            href="/chat"
            className="flex-1 text-center bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-white font-bold py-4 rounded-xl transition-colors text-sm"
          >
            AI 트레이너와 대화하기
          </Link>
          <Link
            href="/routine"
            className="flex-1 text-center text-zinc-200 font-bold py-4 rounded-xl transition-colors text-sm border hover:bg-zinc-800"
            style={{ borderColor: '#2a2a2a' }}
          >
            오늘 루틴 확인
          </Link>
        </div>

      </div>
    </div>
  )
}
