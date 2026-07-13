import Link from 'next/link'
import { prisma } from '@/lib/prisma'

const today = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
})

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export const dynamic = 'force-dynamic'

export default async function Dashboard() {
  let decisionCount = 0
  let learningCount = 0
  let reflectionCount = 0
  let recentDecisions: { id: string; context: string; date: Date }[] = []
  let recentLearnings: { id: string; title: string; tags: string[] }[] = []

  try {
    ;[decisionCount, learningCount, reflectionCount] = await Promise.all([
      prisma.decision.count(),
      prisma.learning.count(),
      prisma.reflection.count(),
    ])

    const [decisions, learnings] = await Promise.all([
      prisma.decision.findMany({
        orderBy: { date: 'desc' },
        take: 3,
        select: { id: true, context: true, date: true },
      }),
      prisma.learning.findMany({
        orderBy: { createdAt: 'desc' },
        take: 2,
        select: { id: true, title: true, tags: true },
      }),
    ])

    recentDecisions = decisions
    recentLearnings = learnings
  } catch {
    // Database not connected yet — show empty state
  }

  return (
    <div>
      <p className="text-gray-500 text-sm mb-4">{today}</p>

      {/* Morning Check-in CTA */}
      <div className="bg-indigo-50 rounded-xl p-4 mb-4 border border-indigo-100">
        <h2 className="font-semibold text-indigo-900 mb-1">{getGreeting()}, Yonathan</h2>
        <p className="text-sm text-indigo-700 mb-3">Start your day with a quick check-in.</p>
        <Link href="/check-in?type=morning" className="btn-primary inline-block text-center">
          Morning Check-in →
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white rounded-xl p-3 border border-gray-100 text-center">
          <p className="text-2xl font-bold text-indigo-600">{decisionCount}</p>
          <p className="text-xs text-gray-500">Decisions Logged</p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-gray-100 text-center">
          <p className="text-2xl font-bold text-emerald-600">{learningCount}</p>
          <p className="text-xs text-gray-500">Learnings Captured</p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-gray-100 text-center">
          <p className="text-2xl font-bold text-amber-600">{reflectionCount}</p>
          <p className="text-xs text-gray-500">Reflections Done</p>
        </div>
      </div>

      {/* Recent Decisions */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-gray-900">Recent Decisions</h3>
          <Link href="/decisions" className="text-sm text-indigo-600">View all →</Link>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          {recentDecisions.length === 0 ? (
            <div className="p-4 text-center text-gray-400 text-sm">
              No decisions yet. <Link href="/decisions" className="text-indigo-500">Log your first one →</Link>
            </div>
          ) : (
            recentDecisions.map((d, i) => (
              <div key={d.id} className={`p-4 ${i < recentDecisions.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <p className="text-sm font-medium">{d.context}</p>
                <p className="text-xs text-gray-400 mt-1">{d.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Recent Learnings */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-gray-900">Recent Learnings</h3>
          <Link href="/learn" className="text-sm text-indigo-600">View all →</Link>
        </div>
        <div className="space-y-2">
          {recentLearnings.length === 0 ? (
            <div className="bg-white rounded-xl p-4 border border-gray-100 text-center text-gray-400 text-sm">
              No learnings yet. <Link href="/learn" className="text-indigo-500">Capture your first one →</Link>
            </div>
          ) : (
            recentLearnings.map((l) => (
              <div key={l.id} className="bg-white rounded-xl p-4 border border-gray-100">
                <p className="text-sm font-medium">{l.title}</p>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {(l.tags || []).map((tag) => (
                    <span key={tag} className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded">{tag}</span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}