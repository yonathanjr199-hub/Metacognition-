'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { saveCheckIn } from '@/app/actions/check-in'

const morningPrompts = [
  { id: 'thinking', question: "What am I thinking about right now?", placeholder: "What's on your mind..." },
  { id: 'focus', question: "What do I want to focus on today?", placeholder: "My main goal today is..." },
  { id: 'mood', question: "How am I feeling right now?", placeholder: "I feel..." },
  { id: 'energy', question: "What's my energy level?", placeholder: "On a scale of 1-10, my energy is..." },
]

const eveningPrompts = [
  { id: 'learned', question: "What did I learn today?", placeholder: "Today I learned..." },
  { id: 'wentWell', question: "What went well?", placeholder: "Something that went well was..." },
  { id: 'improve', question: "What could have gone better?", placeholder: "I could have..." },
  { id: 'tomorrow', question: "What will I do differently tomorrow?", placeholder: "Tomorrow I will..." },
  { id: 'gratitude', question: "What am I grateful for today?", placeholder: "I'm grateful for..." },
]

function CheckInContent() {
  const searchParams = useSearchParams()
  const [type, setType] = useState<'morning' | 'evening'>('morning')
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const t = searchParams.get('type')
    if (t === 'morning' || t === 'evening') setType(t)
  }, [searchParams])

  const prompts = type === 'morning' ? morningPrompts : eveningPrompts

  const handleChange = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = async () => {
    // Save to Prisma via server action
    await saveCheckIn({ type, content: answers })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <p className="text-5xl mb-4">✨</p>
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {type === 'morning' ? 'Have a great day!' : 'Well done today!'}
        </h2>
        <p className="text-gray-500 mb-6">
          {type === 'morning'
            ? 'Your morning check-in is saved. Go crush it.'
            : 'Your reflections are saved. Rest up.'}
        </p>
        <Link href="/" className="btn-primary inline-block text-center">
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div>
      {/* Type Toggle */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => { setType('morning'); setAnswers({}) }}
          className={`flex-1 py-2 rounded-lg font-medium text-sm transition-colors ${
            type === 'morning'
              ? 'bg-indigo-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          🌅 Morning
        </button>
        <button
          onClick={() => { setType('evening'); setAnswers({}) }}
          className={`flex-1 py-2 rounded-lg font-medium text-sm transition-colors ${
            type === 'evening'
              ? 'bg-indigo-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          🌙 Evening
        </button>
      </div>

      <h2 className="text-lg font-bold text-gray-900 mb-4">
        {type === 'morning' ? 'Morning Check-in' : 'Evening Reflection'}
      </h2>

      {prompts.map((prompt) => (
        <div key={prompt.id} className="prompt-card">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {prompt.question}
          </label>
          <textarea
            value={answers[prompt.id] || ''}
            onChange={(e) => handleChange(prompt.id, e.target.value)}
            placeholder={prompt.placeholder}
            rows={3}
            className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
        </div>
      ))}

      <button onClick={handleSubmit} className="btn-primary">
        Save Check-in
      </button>

      <Link href="/" className="btn-secondary text-center block mt-3">
        Cancel
      </Link>
    </div>
  )
}

export default function CheckInPage() {
  return (
    <Suspense fallback={<div className="text-gray-500 text-center py-12">Loading...</div>}>
      <CheckInContent />
    </Suspense>
  )
}