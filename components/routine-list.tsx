'use client'

import RoutineItem from '@/components/routine-item'
import { Card } from '@/components/ui/card'
import { Loader2, ListX } from 'lucide-react'

interface RoutineListProps {
  routines: any[]
  loading: boolean
  onToggleComplete: (routine: any) => void
  onEdit: (routine: any) => void
  onDelete: (id: string) => void
  apiUrl: string
}

export default function RoutineList({
  routines,
  loading,
  onToggleComplete,
  onEdit,
  onDelete,
  apiUrl,
}: RoutineListProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 text-muted-foreground animate-spin" />
          <p className="text-muted-foreground">Loading routines...</p>
        </div>
      </div>
    )
  }

  if (routines.length === 0) {
    return (
      <Card className="border border-border bg-card p-12 text-center">
        <div className="flex flex-col items-center gap-3">
          <ListX className="h-12 w-12 text-muted-foreground opacity-50" />
          <h3 className="text-lg font-semibold text-foreground">No routines yet</h3>
          <p className="text-sm text-muted-foreground">
            Create your first routine to get started with tracking your daily habits.
          </p>
        </div>
      </Card>
    )
  }

  // Sort by time
  const sortedRoutines = [...routines].sort((a, b) => a.time.localeCompare(b.time))

  // Group by category
  const grouped: Record<string, any[]> = {}
  sortedRoutines.forEach((routine) => {
    if (!grouped[routine.category]) {
      grouped[routine.category] = []
    }
    grouped[routine.category].push(routine)
  })

  const categoryOrder = ['health', 'study', 'work', 'personal', 'other']
  const orderedCategories = categoryOrder.filter((cat) => grouped[cat])

  return (
    <div className="space-y-8">
      {orderedCategories.map((category) => (
        <div key={category}>
          <h2 className="text-xl font-semibold text-foreground mb-4 capitalize">
            {category}
          </h2>
          <div className="space-y-3">
            {grouped[category].map((routine) => (
              <RoutineItem
                key={routine._id}
                routine={routine}
                onToggle={onToggleComplete}
                onEdit={onEdit}
                onDelete={onDelete}
                apiUrl={apiUrl}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
