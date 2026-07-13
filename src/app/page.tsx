import Link from 'next/link'

const today = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
})

export default function Dashboard() {
  return (
    <div>
      <p className="text-gray-500 text-sm mb-4">{today}</p>

      {/* Morning Check-in CTA */}
      <div className="bg-indigo-50 rounded-xl p-4 mb-4 border border-indigo-100">
        <h2 className="font-semibold text-indigo-900 mb-1">Good morning, Yonathan</h2>
        <p className="text-sm text-indigo-700 mb-3">Start your day with a quick check-in.</p>
        <Link href="/check-in?type=morning" className="btn-primary inline-block text-center">
          Morning Check-in →
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white rounded-xl p-3 border border-gray-100 text-center">
          <p className="text-2xl font-bold text-indigo-600">12</p>
          <p className="text-xs text-gray-500">Decisions Logged</p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-gray-100 text-center">
          <p className="text-2xl font-bold text-emerald-600">8</p>
          <p className="text-xs text-gray-500">Learnings Captured</p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-gray-100 text-center">
          <p className="text-2xl font-bold text-amber-600">3</p>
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
          <div className="p-4 border-b border-gray-50">
            <p className="text-sm font-medium">Whether to follow up on the Adama lead</p>
            <p className="text-xs text-gray-400 mt-1">Today, 9:30 AM</p>
          </div>
          <div className="p-4 border-b border-gray-50">
            <p className="text-sm font-medium">Prioritizing Addis Ababa outreach this week</p>
            <p className="text-xs text-gray-400 mt-1">Yesterday</p>
          </div>
          <div className="p-4">
            <p className="text-sm font-medium">Waiting on pricing before pushing again</p>
            <p className="text-xs text-gray-400 mt-1">Jul 9</p>
          </div>
        </div>
      </div>

      {/* Recent Learnings */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-gray-900">Recent Learnings</h3>
          <Link href="/learn" className="text-sm text-indigo-600">View all →</Link>
        </div>
        <div className="space-y-2">
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <p className="text-sm font-medium">Follow-up speed matters more than frequency</p>
            <div className="flex gap-2 mt-2">
              <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded">sales</span>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <p className="text-sm font-medium">Listening to objections first beats pitching immediately</p>
            <div className="flex gap-2 mt-2">
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">communication</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}