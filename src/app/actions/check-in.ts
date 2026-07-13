'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

interface CheckInData {
  type: 'morning' | 'evening'
  content: Record<string, string>
}

export async function saveCheckIn(data: CheckInData) {
  try {
    await prisma.checkIn.create({
      data: {
        type: data.type,
        content: JSON.stringify(data.content),
        date: new Date(),
      },
    })
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error('Failed to save check-in:', error)
    return { success: false, error: 'Failed to save check-in' }
  }
}

export async function getCheckIns() {
  try {
    return await prisma.checkIn.findMany({
      orderBy: { date: 'desc' },
      take: 20,
    })
  } catch (error) {
    console.error('Failed to fetch check-ins:', error)
    return []
  }
}