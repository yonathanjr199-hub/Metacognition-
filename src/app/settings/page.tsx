'use client'

import { useState } from 'react'

export default function SettingsPage() {
  const [name, setName] = useState('Yonathan')
  const [reminder, setReminder] = useState('')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    // TODO: Save to DB
    localStorage.setItem('metacog_name', name)
    localStorage.setItem('metacog_reminder', reminder)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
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
        <label className="block text-sm font-medium text-gray-700 mb-1">Daily Reminder Time (optional)</label>
        <p className="text-xs text-gray-500 mb-2">Get a nudge to do your check-in. Leave blank to disable.</p>
        <input
          type="time"
          value={reminder}
          onChange={(e) => setReminder(e.target.value)}
          className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="prompt-card">
        <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
        <p className="text-sm text-gray-600">Africa/Addis_Ababa (EAT, UTC+3)</p>
      </div>

      <button
        onClick={handleSave}
        className="btn-primary"
      >
        {saved ? '✓ Saved!' : 'Save Settings'}
      </button>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Data</h3>
        <button className="btn-secondary text-center">
          Export My Data
        </button>
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-xl text-center">
        <p className="text-xs text-gray-400">🌙 Metacog v1.0</p>
        <p className="text-xs text-gray-400 mt-1">Built with Next.js + Prisma</p>
      </div>
    </div>
  )
}