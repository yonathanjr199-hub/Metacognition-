'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function saveLearning(data: {
  title: string
  description: string
  source?: string
  tags?: string[]
}) {
  try {
    await prisma.learning.create({
      data: {
        title: data.title,
        description: data.description,
        source: data.source || null,
        tags: data.tags || [],
      },
    })
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error('Failed to save learning:', error)
    return { success: false, error: 'Failed to save learning' }
  }
}

export async function getLearnings() {
  try {
    return await prisma.learning.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    })
  } catch (error) {
    console.error('Failed to fetch learnings:', error)
    return []
  }
}