'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

export default function ChatPage() {
  const router = useRouter()
  const [profile, setProfile] = useState(null)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const textareaRef = useRef(null)

  useEffect(() => {
    const raw = localStorage.getItem('fitcoach_profile')
    if (!raw) {
      router.replace('/')
      return
    }
    const parsed = JSON.parse(raw)
    setProfile(parsed)
    setMessages([
      {
        role: 'assistant',
        content: `${parsed.name}님 안녕하세요! 오늘 운동 루틴이나 식단에 대해 물어보세요 💪`,
      },
    ])
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  function parseAndSave(content) {
    const calMatch = content.match(/CALORIES:(\d+)/)
    if (calMatch) {
      const cal = parseInt(calMatch[1], 10)
      const prev = parseInt(localStorage.getItem('fitcoach_today_calories') || '0', 10)
      localStorage.setItem('fitcoach_today_calories', String(prev + cal))
    }

    const routineMatches = content.match(/\d+세트\s*[×x]\s*\d+회/g)
    if (routineMatches && routineMatches.length >= 3) {
      localStorage.setItem('fitcoach_routine', content)
    }
  }

  async function sendMessage() {
    if (!input.trim() || loading) return

    const userMsg = { role: 'user', content: input.trim() }
    const nextMessages = [...messages, userMsg]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages, userProfile: profile }),
      })
      const data = await res.json()

      if (data.error) {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: `오류가 발생했습니다: ${data.error}` },
        ])
      } else {
        const aiContent = data.message.content
        parseAndSave(aiContent)
        setMessages((prev) => [...prev, { role: 'assistant', content: aiContent }])
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '네트워크 오류가 발생했습니다. 다시 시도해주세요.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  function handleInput(e) {
    e.target.style.height = 'auto'
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`
  }

  function renderContent(content) {
    return content.split('\n').map((line, i, arr) => (
      <span key={i}>
        {line}
        {i < arr.length - 1 && <br />}
      </span>
    ))
  }

  return (
    <div className="flex flex-col h-screen" style={{ backgroundColor: '#0f0f0f' }}>

      {/* 헤더 */}
      <header
        className="flex items-center gap-3 px-4 py-4 border-b border-zinc-800 shrink-0"
        style={{ backgroundColor: '#1a1a1a' }}
      >
        <button
          onClick={() => router.back()}
          className="text-zinc-400 hover:text-white transition-colors text-sm px-2 py-1 rounded-lg hover:bg-zinc-800"
        >
          ← 뒤로
        </button>
        <h1 className="text-white font-bold text-lg">FitCoach AI 🏋️</h1>
      </header>

      {/* 메시지 목록 */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] sm:max-w-[70%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                msg.role === 'user'
                  ? 'bg-orange-500 text-white rounded-br-sm'
                  : 'text-white rounded-bl-sm'
              }`}
              style={msg.role === 'assistant' ? { backgroundColor: '#2a2a2a' } : {}}
            >
              {renderContent(msg.content)}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div
              className="rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-zinc-400"
              style={{ backgroundColor: '#2a2a2a' }}
            >
              FitCoach AI가 답변을 준비 중입니다...
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* 입력창 */}
      <div
        className="px-4 py-4 border-t border-zinc-800 shrink-0"
        style={{ backgroundColor: '#1a1a1a' }}
      >
        <div className="flex gap-2 items-end max-w-3xl mx-auto">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onInput={handleInput}
            placeholder="메시지를 입력하세요... (Shift+Enter로 줄바꿈)"
            rows={1}
            className="flex-1 bg-zinc-800 text-white rounded-xl px-4 py-3 outline-none placeholder-zinc-500 resize-none focus:ring-2 focus:ring-orange-500 text-sm leading-relaxed"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className="bg-orange-500 hover:bg-orange-400 disabled:bg-zinc-700 disabled:text-zinc-500 disabled:cursor-not-allowed text-white font-semibold px-5 py-3 rounded-xl transition-colors text-sm shrink-0"
          >
            전송
          </button>
        </div>
        <p className="text-zinc-600 text-xs text-center mt-2">Enter로 전송 · Shift+Enter로 줄바꿈</p>
      </div>

    </div>
  )
}
