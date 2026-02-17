'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Loader2 } from 'lucide-react'

interface Analytics {
  total: number
  completed: number
  completionRate: number
  byCategory: Record<string, { total: number; completed: number }>
}

interface AnalyticsDashboardProps {
  apiUrl: string
  routines?: any[]
}

// Demo analytics for when backend is unavailable
const calculateDemoAnalytics = (routines: any[]): Analytics => {
  const total = routines.length
  const completed = routines.filter(r => r.completed).length
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100)
  
  const byCategory: Record<string, { total: number; completed: number }> = {}
  routines.forEach(routine => {
    if (!byCategory[routine.category]) {
      byCategory[routine.category] = { total: 0, completed: 0 }
    }
    byCategory[routine.category].total += 1
    if (routine.completed) {
      byCategory[routine.category].completed += 1
    }
  })
  
  return { total, completed, completionRate, byCategory }
}

export default function AnalyticsDashboard({ apiUrl, routines = [] }: AnalyticsDashboardProps) {
  const [analytics, setAnalytics] = useState<Analytics | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true)
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 5000)

        try {
          const response = await fetch(`${apiUrl}/routines/analytics`, { signal: controller.signal })
          clearTimeout(timeoutId)
          if (!response.ok) throw new Error('Failed to fetch analytics')
          const data = await response.json()
          setAnalytics(data)
        } finally {
          clearTimeout(timeoutId)
        }
      } catch (error) {
        // Expected error when backend is unavailable - silently use demo data
        if (error instanceof Error && error.name !== 'AbortError') {
          console.log('[v0] Using demo analytics - backend unavailable')
        }
        // Use demo analytics when backend is unavailable
        if (routines.length > 0) {
          setAnalytics(calculateDemoAnalytics(routines))
        }
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [apiUrl, routines])

  if (loading) {
    return (
      <Card className="border border-border bg-card p-6 col-span-1">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-5 w-5 text-muted-foreground animate-spin" />
        </div>
      </Card>
    )
  }

  if (!analytics) {
    return null
  }

  return (
    <Card className="border border-border bg-card p-6 col-span-1 md:col-span-2 lg:col-span-2">
      <div className="space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Daily Progress</p>
          <div className="mt-2 flex items-center gap-3">
            <div className="flex-1">
              <div className="relative h-2 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-accent to-primary transition-all"
                  style={{ width: `${Math.min(analytics.completionRate, 100)}%` }}
                />
              </div>
            </div>
            <span className="text-2xl font-bold text-accent">{analytics.completionRate}%</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-xs text-muted-foreground font-medium">Completed</p>
            <p className="text-2xl font-bold text-accent mt-1">{analytics.completed}</p>
            <p className="text-xs text-muted-foreground mt-1">of {analytics.total}</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-xs text-muted-foreground font-medium">Remaining</p>
            <p className="text-2xl font-bold text-primary mt-1">
              {Math.max(0, analytics.total - analytics.completed)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">to complete</p>
          </div>
        </div>
      </div>
    </Card>
  )
}
