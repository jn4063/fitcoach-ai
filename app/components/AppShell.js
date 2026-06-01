'use client'

import { useState, useCallback, createContext, useContext, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

// ─── Context ─────────────────────────────────────────────────────────────────

const AppContext = createContext({
  showError: () => {},
  setGlobalLoading: () => {},
})

export function useToast() {
  return useContext(AppContext).showError
}

export function useGlobalLoading() {
  return useContext(AppContext).setGlobalLoading
}

// ─── NavBar ───────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { href: '/home', label: '홈', emoji: '🏠' },
  { href: '/chat', label: '채팅', emoji: '💬' },
  { href: '/routine', label: '루틴', emoji: '📋' },
]

function NavBar({ pathname }) {
  if (pathname === '/') return null

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 flex border-t"
      style={{ backgroundColor: '#1a1a1a', borderColor: '#2a2a2a' }}
    >
      {NAV_ITEMS.map(({ href, label, emoji }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            className={`flex-1 flex flex-col items-center py-3 gap-0.5 transition-colors min-w-0 ${
              active ? 'text-orange-500' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <span className="text-xl leading-none">{emoji}</span>
            <span
              className={`text-xs font-medium leading-none ${
                active ? 'text-orange-500' : ''
              }`}
            >
              {label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}

// ─── Toast ────────────────────────────────────────────────────────────────────

function Toast({ message, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000)
    return () => clearTimeout(t)
  }, [message, onClose])

  return (
    <div
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] flex items-center gap-2 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-2xl whitespace-nowrap"
      style={{ backgroundColor: '#dc2626', maxWidth: 'calc(100vw - 2rem)' }}
      role="alert"
    >
      <span>⚠️</span>
      <span className="truncate">{message}</span>
      <button
        onClick={onClose}
        className="ml-1 opacity-60 hover:opacity-100 transition-opacity shrink-0"
        aria-label="닫기"
      >
        ✕
      </button>
    </div>
  )
}

// ─── Spinner ──────────────────────────────────────────────────────────────────

function Spinner() {
  return (
    <div
      className="fixed inset-0 z-[9998] flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
      aria-label="로딩 중"
    >
      <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

// ─── AppShell ─────────────────────────────────────────────────────────────────

export default function AppShell({ children }) {
  const pathname = usePathname()
  const [toast, setToast] = useState(null)
  const [loading, setLoadingState] = useState(false)

  const showError = useCallback((message = '잠시 후 다시 시도해주세요') => {
    setToast(message)
  }, [])

  const dismissToast = useCallback(() => setToast(null), [])

  const setGlobalLoading = useCallback((v) => setLoadingState(v), [])

  const isOnboarding = pathname === '/'

  return (
    <AppContext.Provider value={{ showError, setGlobalLoading }}>
      {toast && <Toast message={toast} onClose={dismissToast} />}
      {loading && <Spinner />}

      {/* 네비 바가 있는 페이지는 하단 여백 추가 */}
      <div className={isOnboarding ? '' : 'pb-[68px]'}>{children}</div>

      <NavBar pathname={pathname} />
    </AppContext.Provider>
  )
}
