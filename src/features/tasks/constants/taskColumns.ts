import type { BadgeVariant } from '@/shared/ui'
import type { TaskPriority, TaskStatus } from '../types/task.types'

export interface TaskColumnConfig {
  id: TaskStatus
  title: string
  badgeVariant: BadgeVariant
  emptyMessage: string
}

export const TASK_COLUMNS: readonly TaskColumnConfig[] = [
  {
    id: 'todo',
    title: 'Todo',
    badgeVariant: 'todo',
    emptyMessage: 'No tasks queued yet. Create one or drop a card here.',
  },
  {
    id: 'in_progress',
    title: 'In Progress',
    badgeVariant: 'in-progress',
    emptyMessage: 'Nothing in progress right now.',
  },
  {
    id: 'done',
    title: 'Done',
    badgeVariant: 'done',
    emptyMessage: 'Completed tasks will appear here.',
  },
] as const

export const PRIORITY_BADGE_MAP: Record<
  TaskPriority,
  { label: string; variant: BadgeVariant }
> = {
  low: { label: 'Low', variant: 'info' },
  medium: { label: 'Medium', variant: 'warning' },
  high: { label: 'High', variant: 'danger' },
}
