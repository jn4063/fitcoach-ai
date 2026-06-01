'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const GOALS = [
  { value: '다이어트', label: '다이어트 🔥' },
  { value: '근력향상', label: '근력향상 💪' },
  { value: '체형유지', label: '체형유지 ⚖️' },
]

const LEVELS = [
  { value: '초보', label: '초보 🌱' },
  { value: '중급', label: '중급 🏃' },
  { value: '고급', label: '고급 🏆' },
]

const EQUIPMENT_OPTIONS = ['맨몸', '덤벨', '바벨', '머신']

export default function OnboardingPage() {
  const router = useRouter()

  const [form, setForm] = useState({
    name: '',
    height: '',
    weight: '',
    goal: '',
    level: '',
    equipment: [],
  })

  const [errors, setErrors] = useState({})

  function toggleEquipment(item) {
    setForm((prev) => ({
      ...prev,
      equipment: prev.equipment.includes(item)
        ? prev.equipment.filter((e) => e !== item)
        : [...prev.equipment, item],
    }))
  }

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = '이름을 입력해주세요.'
    if (!form.height) e.height = '키를 입력해주세요.'
    if (!form.weight) e.weight = '체중을 입력해주세요.'
    if (!form.goal) e.goal = '목표를 선택해주세요.'
    if (!form.level) e.level = '운동 경력을 선택해주세요.'
    if (form.equipment.length === 0) e.equipment = '보유 장비를 하나 이상 선택해주세요.'
    return e
  }

  function handleSubmit() {
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    localStorage.setItem('fitcoach_profile', JSON.stringify(form))
    router.push('/home')
  }

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4" style={{ backgroundColor: '#0f0f0f' }}>

      {/* 로고 */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-white tracking-tight">FitCoach AI 🏋️</h1>
        <p className="text-zinc-400 mt-2 text-sm">나만의 AI 개인 헬스 트레이너를 시작해보세요</p>
      </div>

      {/* 카드 */}
      <div
        className="w-full max-w-lg rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl"
        style={{ backgroundColor: '#1a1a1a' }}
      >

        {/* 이름 */}
        <div>
          <label className="block text-white font-medium mb-2 text-sm">👤 이름</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="이름을 입력하세요"
            className={`w-full bg-zinc-800 text-white rounded-xl px-4 py-3 outline-none placeholder-zinc-500 transition-shadow focus:ring-2 focus:ring-orange-500 ${
              errors.name ? 'ring-2 ring-red-500' : ''
            }`}
          />
          {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
        </div>

        {/* 키 */}
        <div>
          <label className="block text-white font-medium mb-2 text-sm">📏 키</label>
          <div className="relative">
            <input
              type="number"
              value={form.height}
              onChange={(e) => setForm((prev) => ({ ...prev, height: e.target.value }))}
              placeholder="170"
              min="100"
              max="250"
              className={`w-full bg-zinc-800 text-white rounded-xl px-4 py-3 pr-14 outline-none placeholder-zinc-500 transition-shadow focus:ring-2 focus:ring-orange-500 ${
                errors.height ? 'ring-2 ring-red-500' : ''
              }`}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 text-sm pointer-events-none">cm</span>
          </div>
          {errors.height && <p className="text-red-400 text-xs mt-1.5">{errors.height}</p>}
        </div>

        {/* 체중 */}
        <div>
          <label className="block text-white font-medium mb-2 text-sm">⚖️ 체중</label>
          <div className="relative">
            <input
              type="number"
              value={form.weight}
              onChange={(e) => setForm((prev) => ({ ...prev, weight: e.target.value }))}
              placeholder="70"
              min="30"
              max="300"
              className={`w-full bg-zinc-800 text-white rounded-xl px-4 py-3 pr-14 outline-none placeholder-zinc-500 transition-shadow focus:ring-2 focus:ring-orange-500 ${
                errors.weight ? 'ring-2 ring-red-500' : ''
              }`}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 text-sm pointer-events-none">kg</span>
          </div>
          {errors.weight && <p className="text-red-400 text-xs mt-1.5">{errors.weight}</p>}
        </div>

        {/* 목표 */}
        <div>
          <label className="block text-white font-medium mb-2 text-sm">🎯 목표</label>
          <div className={`flex gap-2 sm:gap-3 rounded-xl p-0.5 ${errors.goal ? 'ring-2 ring-red-500' : ''}`}>
            {GOALS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setForm((prev) => ({ ...prev, goal: value }))}
                className={`flex-1 py-3 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                  form.goal === value
                    ? 'bg-orange-500 text-white'
                    : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {errors.goal && <p className="text-red-400 text-xs mt-1.5">{errors.goal}</p>}
        </div>

        {/* 운동 경력 */}
        <div>
          <label className="block text-white font-medium mb-2 text-sm">🏅 운동 경력</label>
          <div className={`flex gap-2 sm:gap-3 rounded-xl p-0.5 ${errors.level ? 'ring-2 ring-red-500' : ''}`}>
            {LEVELS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setForm((prev) => ({ ...prev, level: value }))}
                className={`flex-1 py-3 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                  form.level === value
                    ? 'bg-orange-500 text-white'
                    : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {errors.level && <p className="text-red-400 text-xs mt-1.5">{errors.level}</p>}
        </div>

        {/* 보유 장비 */}
        <div>
          <label className="block text-white font-medium mb-2 text-sm">
            🏋️ 보유 장비{' '}
            <span className="text-zinc-400 text-xs font-normal">(복수 선택 가능)</span>
          </label>
          <div className={`grid grid-cols-2 gap-2 sm:gap-3 rounded-xl p-0.5 ${errors.equipment ? 'ring-2 ring-red-500' : ''}`}>
            {EQUIPMENT_OPTIONS.map((item) => (
              <button
                key={item}
                onClick={() => toggleEquipment(item)}
                className={`py-3 rounded-xl text-sm font-medium transition-colors ${
                  form.equipment.includes(item)
                    ? 'bg-orange-500 text-white'
                    : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          {errors.equipment && <p className="text-red-400 text-xs mt-1.5">{errors.equipment}</p>}
        </div>

        {/* 완료 버튼 */}
        <button
          onClick={handleSubmit}
          className="w-full bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-white font-bold py-4 rounded-xl transition-colors text-base tracking-wide"
        >
          시작하기 →
        </button>

      </div>
    </div>
  )
}
