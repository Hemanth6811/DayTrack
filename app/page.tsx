'use client'

import { useState, useEffect } from 'react'
import RoutineList from '@/components/routine-list'
import RoutineForm from '@/components/routine-form'
import AnalyticsDashboard from '@/components/analytics-dashboard'
import ThemeToggle from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { CheckCircle2, RotateCcw } from 'lucide-react'
import { toast } from 'sonner'

interface Routine {
  _id: string
  title: string
  description: string
  category: string
  priority: string
  time: string
  completed: boolean
  completedDate: string | null
  createdAt: string
  updatedAt: string
}

// Demo data for when backend is unavailable
const DEMO_ROUTINES: Routine[] = [
  {
    _id: '1',
    title: 'Morning Meditation',
    description: 'Start the day with mindfulness',
    category: 'health',
    priority: 'high',
    time: '07:00',
    completed: true,
    completedDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '2',
    title: 'Review Project Requirements',
    description: 'Check daily tasks and goals',
    category: 'work',
    priority: 'high',
    time: '08:00',
    completed: false,
    completedDate: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '3',
    title: 'Gym Session',
    description: '45 minutes of cardio and weights',
    category: 'health',
    priority: 'medium',
    time: '18:00',
    completed: false,
    completedDate: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '4',
    title: 'Read Technical Article',
    description: 'Keep up with industry trends',
    category: 'study',
    priority: 'medium',
    time: '20:00',
    completed: false,
    completedDate: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

export default function Home() {
  const [routines, setRoutines] = useState<Routine[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingRoutine, setEditingRoutine] = useState<Routine | null>(null)
  const [filter, setFilter] = useState({ category: 'all', status: 'all' })
  const [apiAvailable, setApiAvailable] = useState(false)

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

  // Fetch routines
  useEffect(() => {
    const fetchRoutines = async () => {
      try {
        setLoading(true)
        let url = `${API_URL}/routines`
        const params = new URLSearchParams()
        
        if (filter.category !== 'all') params.append('category', filter.category)
        if (filter.status === 'completed') params.append('completed', 'true')
        if (filter.status === 'pending') params.append('completed', 'false')
        
        if (params.size > 0) url += '?' + params.toString()

        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 5000)

        try {
          const response = await fetch(url, { signal: controller.signal })
          clearTimeout(timeoutId)
          if (!response.ok) throw new Error('Failed to fetch routines')
          const data = await response.json()
          setRoutines(data)
          setApiAvailable(true)
        } finally {
          clearTimeout(timeoutId)
        }
      } catch (error) {
        // Expected error when backend is unavailable - silently use demo data
        if (error instanceof Error && error.name !== 'AbortError') {
          console.log('[v0] Using demo data - backend unavailable')
        }
        // Use demo data when backend is unavailable
        setRoutines(DEMO_ROUTINES)
        setApiAvailable(false)
      } finally {
        setLoading(false)
      }
    }

    fetchRoutines()
  }, [filter, API_URL])

  const handleAddRoutine = (routine: Routine) => {
    setRoutines([...routines, routine])
    setShowForm(false)
    toast.success('Routine added successfully')
  }

  const handleUpdateRoutine = (updatedRoutine: Routine) => {
    setRoutines(routines.map(r => r._id === updatedRoutine._id ? updatedRoutine : r))
    setEditingRoutine(null)
    toast.success('Routine updated successfully')
  }

  const handleDeleteRoutine = (id: string) => {
    setRoutines(routines.filter(r => r._id !== id))
    toast.success('Routine deleted')
  }

  const handleToggleComplete = async (routine: Routine) => {
    try {
      const updated = {
        ...routine,
        completed: !routine.completed,
        completedDate: !routine.completed ? new Date().toISOString() : null,
      }
      
      if (apiAvailable) {
        const response = await fetch(`${API_URL}/routines/${routine._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ completed: !routine.completed })
        })
        if (!response.ok) throw new Error('Failed to update routine')
      }
      
      handleUpdateRoutine(updated)
    } catch (error) {
      console.error('Error updating routine:', error)
      // Still update locally for demo mode
      handleUpdateRoutine({
        ...routine,
        completed: !routine.completed,
        completedDate: !routine.completed ? new Date().toISOString() : null,
      })
    }
  }

  const handleResetDay = async () => {
    try {
      const resetRoutines = routines.map(r => ({
        ...r,
        completed: false,
        completedDate: null,
      }))
      
      if (apiAvailable) {
        const response = await fetch(`${API_URL}/routines/reset-daily`, { method: 'POST' })
        if (!response.ok) throw new Error('Failed to reset')
        const data = await response.json()
        toast.success(`Reset ${data.modifiedCount} completed routines`)
      } else {
        toast.success(`Reset ${resetRoutines.filter(r => r.completed).length} completed routines`)
      }
      
      setRoutines(resetRoutines)
    } catch (error) {
      console.error('Error resetting day:', error)
      // Still reset locally for demo mode
      setRoutines(routines.map(r => ({
        ...r,
        completed: false,
        completedDate: null,
      })))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">DayTrack</h1>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Demo Mode Banner */}
        {!apiAvailable && (
          <Card className="mb-6 border border-accent/50 bg-accent/10 p-4">
            <p className="text-sm text-foreground">
              <span className="font-semibold">Demo Mode:</span> Backend server is not running. You're viewing demo data with local functionality. To enable full features, run the backend server with <code className="rounded bg-background/50 px-2 py-1 font-mono text-xs">npm run dev:backend</code>
            </p>
          </Card>
        )}
        {/* Stats and Controls */}
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
          <AnalyticsDashboard apiUrl={API_URL} routines={routines} />
          <div className="flex flex-col gap-2 md:col-span-1 lg:col-span-1">
            <Button
              onClick={() => {
                setEditingRoutine(null)
                setShowForm(!showForm)
              }}
              className="h-full bg-primary hover:bg-primary/90"
              size="lg"
            >
              + Add Routine
            </Button>
          </div>
          <div className="flex flex-col gap-2 md:col-span-1 lg:col-span-1">
            <Button
              onClick={handleResetDay}
              variant="outline"
              className="h-full gap-2"
              size="lg"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Day
            </Button>
          </div>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <Card className="mb-8 border border-border bg-card p-6">
            <RoutineForm
              apiUrl={API_URL}
              routine={editingRoutine}
              onSuccess={(routine) => {
                if (editingRoutine) {
                  handleUpdateRoutine(routine)
                } else {
                  handleAddRoutine(routine)
                }
              }}
              onCancel={() => {
                setShowForm(false)
                setEditingRoutine(null)
              }}
            />
          </Card>
        )}

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          <div className="flex gap-2">
            <select
              value={filter.category}
              onChange={(e) => setFilter({ ...filter, category: e.target.value })}
              className="rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground hover:bg-muted"
            >
              <option value="all">All Categories</option>
              <option value="study">Study</option>
              <option value="health">Health</option>
              <option value="work">Work</option>
              <option value="personal">Personal</option>
              <option value="other">Other</option>
            </select>
            <select
              value={filter.status}
              onChange={(e) => setFilter({ ...filter, status: e.target.value })}
              className="rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground hover:bg-muted"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>

        {/* Routines List */}
        <RoutineList
          routines={routines}
          loading={loading}
          onToggleComplete={handleToggleComplete}
          onEdit={(routine) => {
            setEditingRoutine(routine)
            setShowForm(true)
          }}
          onDelete={handleDeleteRoutine}
          apiUrl={API_URL}
        />
      </main>
    </div>
  )
}
