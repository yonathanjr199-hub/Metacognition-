'use client'

import { useState } from 'react'
import Link from 'next/link'
import { saveLearning } from '@/app/actions/learn'

const mockLearnings = [
  {
    id: '1',
    title: 'Follow-up speed matters more than frequency',
    description: 'Three quick touches beat five aggressive ones. Space them out, add value each time.',
    source: 'sales call',
    tags: ['sales'],
    createdAt: '2026-07-10',
  },
  {
    id: '2',
    title: 'Listening to objections first beats pitching immediately',
    description: 'When a prospect pushes back, my first instinct used to be explaining. Now I listen first.',
    source: 'conversation',
    tags: ['communication'],
    createdAt: '2026-07-08',
  },
  {
    id: '3',
    title: 'Closing is easier when they\'ve already said yes mentally',
    description: 'Build认同 before asking for the commit. The close is just a formality.',
    source: 'sales call',
    tags: ['sales', 'closing'],
    createdAt: '2026-07-05',
  },
]

const emptyForm = {
  title: '',
  description: '',
  source: '',
  tags: '',
}

const commonTags = ['sales', 'communication', 'closing', 'leadership', 'mistake', 'win']

export default function LearnPage() {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(emptyForm)

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    // Save to Prisma via server action
    const tagsArray = form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : []
    await saveLearning({ title: form.title, description: form.description, source: form.source, tags: tagsArray })
    setShowForm(false)
    setForm(emptyForm)
  }

  if (showForm) {
    return (
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-900">New Learning</h2>
          <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <div className="prompt-card">
          <label className="block text-sm font-medium text-gray-700 mb-1">What did you learn?</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g. Follow-up speed matters more than frequency"
            className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="prompt-card">
          <label className="block text-sm font-medium text-gray-700 mb-1">Tell me more</label>
          <textarea
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Elaborate on the lesson..."
            rows={4}
            className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
        </div>

        <div className="prompt-card">
          <label className="block text-sm font-medium text-gray-700 mb-1">Where did this come from?</label>
          <input
            type="text"
            value={form.source}
            onChange={(e) => handleChange('source', e.target.value)}
            placeholder="sales call, book, conversation, mistake..."
            className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="prompt-card">
          <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
          <div className="flex flex-wrap gap-2">
            {commonTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  const current = form.tags ? form.tags.split(',').map(t => t.trim()) : []
                  if (current.includes(tag)) {
                    handleChange('tags', current.filter(t => t !== tag).join(', '))
                  } else {
                    handleChange('tags', [...current, tag].join(', '))
                  }
                }}
                className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                  form.tags.includes(tag)
                    ? 'bg-indigo-100 border-indigo-300 text-indigo-700'
                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={form.tags}
            onChange={(e) => handleChange('tags', e.target.value)}
            placeholder="Or type custom tags..."
            className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-2"
          />
        </div>

        <button onClick={handleSubmit} className="btn-primary">Save Learning</button>
        <button onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-900">Learning Tracker</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 transition-colors"
        >
          + New
        </button>
      </div>

      <p className="text-sm text-gray-500 mb-4">
        Capture lessons from calls, conversations, mistakes, and wins.
      </p>

      <div className="space-y-3">
        {mockLearnings.map((l) => (
          <div key={l.id} className="bg-white rounded-xl p-4 border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900 mb-1">{l.title}</h3>
            <p className="text-xs text-gray-600 mb-2">{l.description}</p>
            <div className="flex items-center gap-2 flex-wrap">
              {l.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded"
                >
                  {tag}
                </span>
              ))}
              {l.source && (
                <span className="text-xs text-gray-400">• {l.source}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
        <p className="text-sm text-emerald-800">
          <strong>💡 Tip:</strong> When something goes wrong, ask "What can I learn from this?" — not "whose fault is this?"
        </p>
      </div>
    </div>
  )
}