import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: Request) {
  const code = request.headers.get('x-pro-code')
  if (code !== 'meta2026pro') {
    return NextResponse.json(
      { error: 'Pro feature. Unlock with a Pro code in Settings.' },
      { status: 403 }
    )
  }

  try {
    const [decisions, learnings, reflections, checkIns] = await Promise.all([
      prisma.decision.findMany({ orderBy: { date: 'asc' } }),
      prisma.learning.findMany({ orderBy: { createdAt: 'asc' } }),
      prisma.reflection.findMany({ orderBy: { weekOf: 'asc' } }),
      prisma.checkIn.findMany({ orderBy: { date: 'asc' } }),
    ])

    const exportData = {
      exportedAt: new Date().toISOString(),
      app: 'Metacog v1.0',
      summary: {
        totalDecisions: decisions.length,
        totalLearnings: learnings.length,
        totalReflections: reflections.length,
        totalCheckIns: checkIns.length,
      },
      decisions: decisions.map(d => ({
        context: d.context,
        reasoning: d.reasoning,
        outcome: d.outcome,
        reflection: d.reflection,
        date: new Date(d.date).toLocaleDateString('en-US'),
      })),
      learnings: learnings.map(l => ({
        title: l.title,
        description: l.description,
        source: l.source,
        tags: l.tags,
        createdAt: new Date(l.createdAt).toLocaleDateString('en-US'),
      })),
      reflections: reflections.map(r => ({
        content: JSON.parse(r.content as string),
        weekOf: new Date(r.weekOf).toLocaleDateString('en-US'),
      })),
      checkIns: checkIns.map(c => ({
        type: c.type,
        content: JSON.parse(c.content as string),
        date: new Date(c.date).toLocaleDateString('en-US'),
      })),
    }

    return NextResponse.json(exportData, {
      headers: {
        'Content-Disposition': 'attachment; filename="metacog-export.json"',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Export failed' }, { status: 500 })
  }
}