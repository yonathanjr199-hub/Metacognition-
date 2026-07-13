'use client'

import { useState } from 'react'
import { saveReflection } from '@/app/actions/reflect'

const weekStart = () => {
  const now = new Date()
  const day = now.getDay()
  const diff = now.getDate() - day + (day === 0 ? -6 : 1)
  const monday = new Date(now.setDate(diff))
  return monday.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const defaultPrompts = [
  {
    id: 'patterns',
    question: 'What patterns showed up this week?',
    placeholder: ' recurring thoughts, behaviors, or situations...',
  },
  {
    id: 'triggers',
    question: 'What triggered me emotionally?',
    placeholder: ' events, people, or conversations that frustrated or excited me...',
  },
  {
    id: 'whatWorked',
    question: 'What worked well for me?',
    placeholder: ' strategies, mindsets, or habits that paid off...',
  },
  {
    id: 'whatDrain',
    question: 'What drained me?',
    placeholder: ' things that cost more energy than they gave back...',
  },
  {
    id: 'growth',
    question: 'How did I grow this week?',
    placeholder: ' new understanding, skill, or perspective...',
  },
  {
    id: 'nextWeek',
    question: 'What will I do differently next week?',
    placeholder: ' specific adjustments based on what I learned...',
  },
]

export default function ReflectPage() {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = async () => {
    // Save to Prisma via server action
    await saveReflection({ weekOf: weekStart(), content: answers })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <p className="text-5xl mb-4">🔍</p>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Reflection Complete</h2>
        <p className="text-gray-500 mb-6">
          You've completed your weekly pulse. Awareness is the first step to change.
        </p>
        <button
          onClick={() => { setSubmitted(false); setAnswers({}) }}
          className="btn-primary inline-block text-center"
        >
          Start New Reflection
        </button>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-lg font-bold text-gray-900 mb-1">Weekly Reflection</h2>
      <p className="text-sm text-gray-500 mb-4">Week of {weekStart()}</p>

      <div className="bg-indigo-50 rounded-xl p-3 mb-4 border border-indigo-100">
        <p className="text-xs text-indigo-700">
          <strong>Tip:</strong> Do this once a week, same day. It's not about being perfect — it's about noticing.
        </p>
      </div>

      {defaultPrompts.map((prompt) => (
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
        Save Reflection
      </button>

      <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">What is a Weekly Reflection?</h3>
        <p className="text-xs text-gray-600">
          It's a structured pause — a moment to zoom out and see the patterns your daily mind misses. 
          Over time, you'll start to see what you naturally gravitate toward, what you avoid, 
          and what actually moves the needle for you.
        </p>
      </div>
    </div>
  )
}