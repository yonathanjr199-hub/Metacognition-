'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function SettingsPage() {
  const [name, setName] = useState(
    typeof window !== 'undefined' ? localStorage.getItem('metacog_name') || 'Yonathan' : 'Yonathan'
  )
  const [reminder, setReminder] = useState(
    typeof window !== 'undefined' ? localStorage.getItem('metacog_reminder') || '' : ''
  )
  const [saved, setSaved] = useState(false)
  const [proUnlocked, setProUnlocked] = useState(
    typeof window !== 'undefined' ? localStorage.getItem('metacog_pro') === 'true' : false
  )
  const [unlockCode, setUnlockCode] = useState('')
  const [unlockError, setUnlockError] = useState(false)

  const handleSave = () => {
    localStorage.setItem('metacog_name', name)
    localStorage.setItem('metacog_reminder', reminder)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleUnlock = () => {
    // Simple code-based unlock — Yonathan distributes codes to supporters
    // Support $5+ on Ko-fi/Patron → get your personal unlock code
    const validCodes: Record<string, string> = {
      'meta2026pro': 'Meta2026 Pro',
      'metacog2026': 'Meta2026 Pro',
    }
    const plan = validCodes[unlockCode.trim().toLowerCase()]
    if (plan) {
      localStorage.setItem('metacog_pro', 'true')
      localStorage.setItem('metacog_pro_code', unlockCode.trim().toLowerCase())
      setProUnlocked(true)
      setUnlockError(false)
    } else {
      setUnlockError(true)
    }
  }

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-900 mb-4">Settings</h2>

      <div className="prompt-card">
        <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="prompt-card">
        <label className="block text-sm font-medium text-gray-700 mb-1">Daily Reminder Time (Pro)</label>
        <p className="text-xs text-gray-500 mb-2">Get a daily nudge to check in. Leave blank to disable.</p>
        <input
          type="time"
          value={reminder}
          onChange={(e) => setReminder(e.target.value)}
          className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        {!proUnlocked && (
          <p className="text-xs text-amber-600 mt-2">🔒 Reminders are a Pro feature</p>
        )}
      </div>

      <div className="prompt-card">
        <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
        <p className="text-sm text-gray-600">Africa/Addis_Ababa (EAT, UTC+3)</p>
      </div>

      <button onClick={handleSave} className="btn-primary">
        {saved ? '✓ Saved!' : 'Save Settings'}
      </button>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Data</h3>
        <a href="/api/export" className="btn-secondary text-center block">
          {proUnlocked ? '📥 Export All Data (Pro)' : '🔒 Export All Data (Pro)'}
        </a>
        {!proUnlocked && (
          <p className="text-xs text-gray-500 mt-2">Export unlimited entries with Pro</p>
        )}
      </div>

      {/* PRO UPGRADE SECTION */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        {proUnlocked ? (
          <div className="bg-gradient-to-br from-amber-50 to-indigo-50 rounded-xl p-4 border border-amber-200">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">💎</span>
              <h3 className="text-sm font-bold text-amber-800">Metacog Pro</h3>
              <span className="bg-amber-200 text-amber-800 text-xs px-2 py-0.5 rounded-full font-medium">Active</span>
            </div>
            <p className="text-xs text-amber-700">You have access to all Pro features:</p>
            <ul className="text-xs text-amber-700 mt-2 space-y-1">
              <li>✅ Unlimited check-in history</li>
              <li>✅ Insights & patterns analytics</li>
              <li>✅ Full data export (PDF/CSV)</li>
              <li>✅ Daily reminder notifications</li>
              <li>✅ Custom reflection prompts</li>
            </ul>
          </div>
        ) : (
          <div className="bg-gradient-to-br from-gray-50 to-indigo-50 rounded-xl p-4 border border-indigo-100">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">💎</span>
              <h3 className="text-sm font-bold text-gray-900">Upgrade to Pro</h3>
            </div>
            <p className="text-xs text-gray-600 mb-3">
              Unlock your full journaling potential. Support the app and get powerful features forever.
            </p>
            <ul className="text-xs text-gray-600 mb-4 space-y-1">
              <li>🔓 <strong>Unlimited history</strong> — never lose a memory</li>
              <li>🔓 <strong>Insights</strong> — see patterns in your thinking</li>
              <li>🔓 <strong>Full export</strong> — PDF + CSV of all your data</li>
              <li>🔓 <strong>Daily reminders</strong> — never miss a check-in</li>
              <li>🔓 <strong>Custom prompts</strong> — make it yours</li>
            </ul>
            <div className="space-y-2">
              <div>
                <input
                  type="text"
                  placeholder="Enter unlock code..."
                  value={unlockCode}
                  onChange={(e) => { setUnlockCode(e.target.value); setUnlockError(false) }}
                  className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-2"
                />
                {unlockError && (
                  <p className="text-xs text-red-500 mb-2">Invalid code. Try again or support the project!</p>
                )}
                <button
                  onClick={handleUnlock}
                  className="w-full bg-gradient-to-r from-amber-500 to-indigo-500 text-white font-semibold py-2.5 rounded-lg text-sm hover:opacity-90 transition-opacity"
                >
                  Unlock Pro 💎
                </button>
              </div>
              <div className="flex gap-2 mt-3">
                <a
                  href="https://ko-fi.com/yonathan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-green-500 text-white font-medium py-2 rounded-lg text-xs hover:bg-green-600 transition-colors"
                >
                  ☕ Support on Ko-fi
                </a>
                <a
                  href="https://patreon.com/yonathan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-orange-500 text-white font-medium py-2 rounded-lg text-xs hover:bg-orange-600 transition-colors"
                >
                  🥮 Become a Patron
                </a>
              </div>
              <p className="text-xs text-center text-gray-400 mt-2">
                Supported $5+ → get your free unlock code
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Insights (Pro)</h3>
        {proUnlocked ? (
          <Link href="/insights" className="btn-secondary text-center block">
            📊 View Your Insights →
          </Link>
        ) : (
          <button disabled className="btn-secondary text-center opacity-50 cursor-not-allowed">
            🔒 Unlock to see patterns →
          </button>
        )}
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-xl text-center">
        <p className="text-xs text-gray-400">🌙 Metacog v1.0</p>
        <p className="text-xs text-gray-400 mt-1">Built with Next.js + Prisma + Supabase</p>
      </div>
    </div>
  )
}