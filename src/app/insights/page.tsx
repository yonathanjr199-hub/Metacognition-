'use client'

import { useState, useEffect } from 'react'

interface Insight {
  totalEntries: number
  totalDecisions: number
  totalLearnings: number
  totalReflections: number
  totalCheckIns: number
  streak: number
  qualityScore: number
  topTags: { tag: string; count: number }[]
  decisionsPerWeek: { weeks: string[]; data: number[] }
  sources: string[]
}

export default function InsightsPage() {
  const [data, setData] = useState<Insight | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [proUnlocked, setProUnlocked] = useState(false)

  useEffect(() => {
    const pro = localStorage.getItem('metacog_pro') === 'true'
    setProUnlocked(pro)

    if (!pro) {
      setLoading(false)
      return
    }

    const code = localStorage.getItem('metacog_pro_code') || 'meta2026pro'
    fetch('/api/insights', {
      headers: { 'x-pro-code': code },
    })
      .then(r => {
        if (!r.ok) throw new Error('Pro feature')
        return r.json()
      })
      .then(d => {
        setData(d.summary)
        setLoading(false)
      })
      .catch(() => {
        setError('Could not load insights.')
        setLoading(false)
      })
  }, [])

  if (!proUnlocked) {
    return (
      <div className="text-center py-16">
        <p className="text-5xl mb-4">💎</p>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Insights is a Pro Feature</h2>
        <p className="text-gray-500 text-sm mb-6">
          See patterns in your thinking, track your growth, and understand your decision-making over time.
        </p>
        <a href="/settings" className="btn-primary inline-block">
          Unlock Pro in Settings →
        </a>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="text-center py-16">
        <div className="text-4xl mb-4 animate-pulse">📊</div>
        <p className="text-gray-500">Analyzing your data...</p>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="text-center py-16">
        <p className="text-4xl mb-4">😕</p>
        <p className="text-gray-500">{error || 'No data yet. Start journaling!'}</p>
      </div>
    )
  }

  const maxBar = Math.max(...data.decisionsPerWeek.data, 1)

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-900 mb-1">Your Insights</h2>
      <p className="text-sm text-gray-500 mb-6">Patterns from your metacognitive journey</p>

      {/* Summary stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
          <p className="text-3xl font-bold text-indigo-600">{data.totalEntries}</p>
          <p className="text-xs text-gray-500">Total Entries</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
          <p className="text-3xl font-bold text-amber-600">{data.streak}</p>
          <p className="text-xs text-gray-500">Day Streak 🔥</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
          <p className="text-3xl font-bold text-emerald-600">{data.totalLearnings}</p>
          <p className="text-xs text-gray-500">Learnings</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100 text-center">
          <p className="text-3xl font-bold text-blue-600">{data.qualityScore}%</p>
          <p className="text-xs text-gray-500">Decision Quality</p>
        </div>
      </div>

      {/* Decision chart */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 mb-4">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Decisions per Week</h3>
        <div className="flex items-end gap-1.5 h-24">
          {data.decisionsPerWeek.data.map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full bg-indigo-500 rounded-sm transition-all"
                style={{ height: `${Math.max((val / maxBar) * 80, val > 0 ? 4 : 0)}px` }}
              />
              <span className="text-xs text-gray-400 transform -rotate-45 origin-top-left">{data.decisionsPerWeek.weeks[i]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top learning tags */}
      {data.topTags.length > 0 && (
        <div className="bg-white rounded-xl p-4 border border-gray-100 mb-4">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">Top Learning Topics</h3>
          <div className="flex flex-wrap gap-2">
            {data.topTags.map(({ tag, count }) => (
              <div key={tag} className="flex items-center gap-1.5 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                <span className="text-xs font-medium">{tag}</span>
                <span className="text-xs bg-indigo-200 text-indigo-800 px-1.5 py-0.5 rounded-full">{count}×</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Decision quality */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 mb-4">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Decision Quality Score</h3>
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-gray-100 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-amber-400 to-emerald-500 h-3 rounded-full transition-all"
              style={{ width: `${data.qualityScore}%` }}
            />
          </div>
          <span className="text-sm font-bold text-gray-700">{data.qualityScore}%</span>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          {data.qualityScore >= 70
            ? '🎯 Great! Most of your decisions have outcomes recorded.'
            : '📝 Fill in outcomes on your decisions to track how well you follow through.'}
        </p>
      </div>

      {/* Entry breakdown */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 mb-4">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Entry Breakdown</h3>
        <div className="space-y-2">
          {[
            { label: 'Decisions', count: data.totalDecisions, color: 'bg-indigo-500' },
            { label: 'Learnings', count: data.totalLearnings, color: 'bg-emerald-500' },
            { label: 'Reflections', count: data.totalReflections, color: 'bg-amber-500' },
            { label: 'Check-ins', count: data.totalCheckIns, color: 'bg-blue-500' },
          ].map(({ label, count, color }) => (
            <div key={label} className="flex items-center gap-3">
              <div className={`w-1.5 h-4 ${color} rounded-full`} />
              <span className="text-sm text-gray-600 flex-1">{label}</span>
              <span className="text-sm font-semibold text-gray-800">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {data.totalEntries === 0 && (
        <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100 text-center">
          <p className="text-sm text-indigo-700">
            📝 Start journaling to see your insights here!
          </p>
        </div>
      )}
    </div>
  )
}