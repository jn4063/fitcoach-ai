import { Geist } from 'next/font/google'
import './globals.css'
import AppShell from './components/AppShell'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })

export const metadata = {
  title: 'FitCoach AI',
  description: '나만의 AI 개인 헬스 트레이너',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ko" className={`${geist.variable} h-full antialiased`}>
      <body
        className="min-h-full flex flex-col"
        style={{ backgroundColor: '#0f0f0f' }}
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
