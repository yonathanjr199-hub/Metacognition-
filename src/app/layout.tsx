import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Metacog — Think About Thinking',
  description: 'Personal metacognition journal',
}

const navItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/check-in', label: 'Check-in', icon: '📝' },
  { href: '/decisions', label: 'Decisions', icon: '⚖️' },
  { href: '/learn', label: 'Learn', icon: '💡' },
  { href: '/reflect', label: 'Reflect', icon: '🔍' },
]

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen pb-20">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
          <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
            <h1 className="text-lg font-bold text-indigo-600">🌙 Metacog</h1>
            <Link href="/settings" className="text-2xl">⚙️</Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-lg mx-auto px-4 py-4">
          {children}
        </main>

        {/* Bottom Nav */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-10">
          <div className="max-w-lg mx-auto flex justify-around py-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>
      </body>
    </html>
  )
}