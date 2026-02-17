'use client'

import { CheckCircle2, Circle, Trash2, Edit2, Flag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { toast } from 'sonner'

interface RoutineItemProps {
  routine: any
  onToggle: (routine: any) => void
  onEdit: (routine: any) => void
  onDelete: (id: string) => void
  apiUrl: string
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  study: { bg: 'bg-blue-500/10', text: 'text-blue-600 dark:text-blue-400' },
  health: { bg: 'bg-green-500/10', text: 'text-green-600 dark:text-green-400' },
  work: { bg: 'bg-purple-500/10', text: 'text-purple-600 dark:text-purple-400' },
  personal: { bg: 'bg-orange-500/10', text: 'text-orange-600 dark:text-orange-400' },
  other: { bg: 'bg-gray-500/10', text: 'text-gray-600 dark:text-gray-400' },
}

const priorityIcons: Record<string, string> = {
  high: '🔴',
  medium: '🟡',
  low: '🟢',
}

export default function RoutineItem({
  routine,
  onToggle,
  onEdit,
  onDelete,
  apiUrl,
}: RoutineItemProps) {
  const handleDelete = async () => {
    try {
      const response = await fetch(`${apiUrl}/routines/${routine._id}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Failed to delete')
      onDelete(routine._id)
      toast.success('Routine deleted')
    } catch (error) {
      console.error('Error deleting routine:', error)
      toast.error('Failed to delete routine')
    }
  }

  const colors = categoryColors[routine.category] || categoryColors.other

  return (
    <Card className="overflow-hidden border border-border bg-card hover:border-accent/50 transition-colors">
      <div className={`h-1 ${routine.completed ? 'bg-accent' : 'bg-muted'}`} />
      
      <div className="flex items-start gap-4 p-4 sm:p-6">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(routine)}
          className="flex-shrink-0 mt-1 text-muted-foreground hover:text-accent transition-colors"
          aria-label={routine.completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {routine.completed ? (
            <CheckCircle2 className="h-6 w-6 text-accent" />
          ) : (
            <Circle className="h-6 w-6" />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2 flex-wrap">
            <h3
              className={`text-lg font-semibold ${
                routine.completed ? 'line-through text-muted-foreground' : 'text-foreground'
              }`}
            >
              {routine.title}
            </h3>
            <span className={`text-sm px-2 py-1 rounded-full ${colors.bg} ${colors.text}`}>
              {routine.category}
            </span>
            <span className="text-xl ml-auto">{priorityIcons[routine.priority]}</span>
          </div>

          {routine.description && (
            <p className="text-sm text-muted-foreground mt-1">{routine.description}</p>
          )}

          <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
            <span className="font-mono font-medium">{routine.time}</span>
            {routine.completedDate && (
              <span className="text-xs">
                Completed at{' '}
                {new Date(routine.completedDate).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(routine)}
            className="text-muted-foreground hover:text-foreground"
          >
            <Edit2 className="h-4 w-4" />
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>Delete Routine</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete "{routine.title}"? This action cannot be undone.
              </AlertDialogDescription>
              <div className="flex gap-2 justify-end">
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                  Delete
                </AlertDialogAction>
              </div>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </Card>
  )
}
