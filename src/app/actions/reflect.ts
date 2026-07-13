'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function saveReflection(data: {
  weekOf: string
  content: Record<string, string>
}) {
  try {
    await prisma.reflection.create({
      data: {
        content: JSON.stringify(data.content),
        weekOf: new Date(data.weekOf),
      },
    })
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error('Failed to save reflection:', error)
    return { success: false, error: 'Failed to save reflection' }
  }
}

export async function getReflections() {
  try {
    return await prisma.reflection.findMany({
      orderBy: { weekOf: 'desc' },
      take: 20,
    })
  } catch (error) {
    console.error('Failed to fetch reflections:', error)
    return []
  }
}