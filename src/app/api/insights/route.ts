import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

function isProRequest(request: Request): boolean {
  const code = request.headers.get('x-pro-code')
  return code === 'meta2026pro'
}

export async function GET(request: Request) {
  if (!isProRequest(request)) {
    return NextResponse.json(
      { error: 'Pro feature. Unlock with a Pro code in Settings.' },
      { status: 403 }
    )
  }

  try {
    const [decisions, learnings, reflections, checkIns] = await Promise.all([
      prisma.decision.findMany({ orderBy: { date: 'desc' } }),
      prisma.learning.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.reflection.findMany({ orderBy: { weekOf: 'desc' } }),
      prisma.checkIn.findMany({ orderBy: { date: 'desc' } }),
    ])

    // Compute insights
    const now = new Date()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

    // Decisions per week (last 8 weeks)
    const weeks: string[] = []
    const decisionsPerWeek: number[] = []
    for (let i = 7; i >= 0; i--) {
      const weekStart = new Date(now.getTime() - (i + 1) * 7 * 24 * 60 * 60 * 1000)
      const weekEnd = new Date(now.getTime() - i * 7 * 24 * 60 * 60 * 1000)
      const label = weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      weeks.push(label)
      const count = decisions.filter(d => {
        const dDate = new Date(d.date)
        return dDate >= weekStart && dDate < weekEnd
      }).length
      decisionsPerWeek.push(count)
    }

    // Tag frequency from learnings
    const tagCounts: Record<string, number> = {}
    learnings.forEach(l => {
      (l.tags as string[]).forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1
      })
    })
    const topTags = Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([tag, count]) => ({ tag, count }))

    // Check-in streak
    let streak = 0
    const checkInDates = checkIns.map(c => new Date(c.date).toDateString())
    const today = now.toDateString()
    let checkDate = new Date(now)
    while (checkInDates.includes(checkDate.toDateString()) || streak === 0) {
      if (checkInDates.includes(checkDate.toDateString())) {
        streak++
        checkDate.setDate(checkDate.getDate() - 1)
      } else if (streak === 0) {
        checkDate.setDate(checkDate.getDate() - 1)
        if (!checkInDates.includes(checkDate.toDateString())) break
      }
    }

    // Decision quality score (simple heuristic: decisions with outcome filled = 70%+)
    const decisionsWithOutcome = decisions.filter(d => d.outcome)
    const qualityScore = decisions.length > 0
      ? Math.round((decisionsWithOutcome.length / decisions.length) * 100)
      : 0

    // Total entries
    const totalEntries = decisions.length + learnings.length + reflections.length + checkIns.length

    // Learning sources
    const sources = [...new Set(learnings.map(l => l.source).filter(Boolean))]

    // Reflections per month
    const reflectionsPerMonth: Record<string, number> = {}
    reflections.forEach(r => {
      const month = new Date(r.weekOf).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
      reflectionsPerMonth[month] = (reflectionsPerMonth[month] || 0) + 1
    })

    return NextResponse.json({
      summary: {
        totalEntries,
        totalDecisions: decisions.length,
        totalLearnings: learnings.length,
        totalReflections: reflections.length,
        totalCheckIns: checkIns.length,
        streak,
        qualityScore,
        topTags,
        decisionsPerWeek: { weeks, data: decisionsPerWeek },
        sources,
      },
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch insights' }, { status: 500 })
  }
}