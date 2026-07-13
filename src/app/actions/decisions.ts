'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function saveDecision(data: {
  context: string
  reasoning: string
  outcome?: string
  reflection?: string
}) {
  try {
    await prisma.decision.create({
      data: {
        context: data.context,
        reasoning: data.reasoning,
        outcome: data.outcome || null,
        reflection: data.reflection || null,
        date: new Date(),
      },
    })
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error('Failed to save decision:', error)
    return { success: false, error: 'Failed to save decision' }
  }
}

export async function getDecisions() {
  try {
    return await prisma.decision.findMany({
      orderBy: { date: 'desc' },
      take: 50,
    })
  } catch (error) {
    console.error('Failed to fetch decisions:', error)
    return []
  }
}