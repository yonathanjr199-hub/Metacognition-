'use client'

import { useState } from 'react'
import Link from 'next/link'
import { saveDecision } from '@/app/actions/decisions'

const mockDecisions = [
  {
    id: '1',
    context: 'Whether to follow up on the Adama lead after the initial call went cold.',
    reasoning: 'The timing was off last time. I think they were busy. A check-in shows persistence without being annoying.',
    outcome: '',
    date: '2026-07-11',
  },
  {
    id: '2',
    context: 'Prioritizing Addis Ababa outreach this week over regional leads.',
    reasoning: 'Larger market, more potential deals in pipeline. Focus beats diffusion.',
    outcome: '',
    date: '2026-07-10',
  },
  {
    id: '3',
    context: 'Waiting on pricing before pushing the Hawassa prospect again.',
    reasoning: 'No point pushing when they haven\'t seen numbers. Let them come to me after I send the quote.',
    outcome: '',
    date: '2026-07-09',
  },
]

const emptyForm = {
  context: '',
  reasoning: '',
  outcome: '',
  reflection: '',
}

export default function DecisionsPage() {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(emptyForm)

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    // Save to Prisma via server action
    await saveDecision(form)
    setShowForm(false)
    setForm(emptyForm)
  }

  if (showForm) {
    return (
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-900">New Decision</h2>
          <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <div className="prompt-card">
          <label className="block text-sm font-medium text-gray-700 mb-1">What decision are you facing?</label>
          <textarea
            value={form.context}
            onChange={(e) => handleChange('context', e.target.value)}
            placeholder="I'm deciding whether to..."
            rows={3}
            className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
        </div>

        <div className="prompt-card">
          <label className="block text-sm font-medium text-gray-700 mb-1">What's your reasoning?</label>
          <textarea
            value={form.reasoning}
            onChange={(e) => handleChange('reasoning', e.target.value)}
            placeholder="I'm choosing this because..."
            rows={3}
            className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
        </div>

        <div className="prompt-card">
          <label className="block text-sm font-medium text-gray-700 mb-1">What was the outcome? (fill later)</label>
          <textarea
            value={form.outcome}
            onChange={(e) => handleChange('outcome', e.target.value)}
            placeholder="What actually happened..."
            rows={2}
            className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
        </div>

        <div className="prompt-card">
          <label className="block text-sm font-medium text-gray-700 mb-1">What would you do differently? (reflect later)</label>
          <textarea
            value={form.reflection}
            onChange={(e) => handleChange('reflection', e.target.value)}
            placeholder="Looking back, I would..."
            rows={2}
            className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
        </div>

        <button onClick={handleSubmit} className="btn-primary">Log Decision</button>
        <button onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-900">Decision Log</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 transition-colors"
        >
          + New
        </button>
      </div>

      {mockDecisions.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-4xl mb-3">⚖️</p>
          <p>No decisions logged yet.</p>
          <p className="text-sm mt-1">Start capturing your choices.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {mockDecisions.map((d) => (
            <div key={d.id} className="bg-white rounded-xl p-4 border border-gray-100">
              <p className="text-sm font-medium text-gray-900 mb-2">{d.context}</p>
              <p className="text-xs text-gray-500 mb-2">Reasoning: {d.reasoning}</p>
              {d.outcome && (
                <p className="text-xs text-emerald-600 mb-1">Outcome: {d.outcome}</p>
              )}
              <p className="text-xs text-gray-400">{d.date}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-100">
        <p className="text-sm text-amber-800">
          <strong>💡 Tip:</strong> Log decisions when you make them, then come back to fill in the outcome and reflection once you see results.
        </p>
      </div>
    </div>
  )
}