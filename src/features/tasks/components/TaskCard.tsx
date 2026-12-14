import { Badge, Button, Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/shared/ui'
import { PRIORITY_BADGE_MAP } from '../constants/taskColumns'
import type { Task } from '../types/task.types'

export interface TaskCardProps {
  task: Task
  isDragging?: boolean
  onEdit?: (task: Task) => void
  onDelete?: (taskId: string) => void
  onDragStart?: (taskId: string) => void
}

/**
 * Draggable Kanban task card scaffold.
 *
 * TODO (Practice):
 * - Make the card draggable (`draggable`, `onDragStart`, `onDragEnd`).
 * - Connect Edit and Delete buttons to modal/confirmation handlers.
 */
export function TaskCard({
  task,
  isDragging = false,
  onEdit,
  onDelete,
  onDragStart,
}: TaskCardProps) {
  const priorityMeta = PRIORITY_BADGE_MAP[task.priority]

  return (
    <Card
      interactive
      isDragging={isDragging}
      draggable
      onDragStart={() => onDragStart?.(task.id)}
      padding="md"
    >
      <CardHeader>
        <Badge variant={priorityMeta.variant} size="sm" dot>
          {priorityMeta.label}
        </Badge>
        {task.dueDate && (
          <span className="text-[11px] font-medium text-ink-muted">
            {task.dueDate}
          </span>
        )}
      </CardHeader>

      <CardContent>
        <CardTitle>{task.title}</CardTitle>
        {task.description && (
          <p className="mt-1.5 text-xs text-ink-secondary line-clamp-2">
            {task.description}
          </p>
        )}
      </CardContent>

      <CardFooter>
        <span className="text-[11px] text-ink-muted">
          Updated {task.updatedAt}
        </span>
        <div className="flex items-center gap-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onEdit?.(task)}
          >
            Edit
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onDelete?.(task.id)}
            className="text-danger hover:text-danger hover:bg-danger-subtle"
          >
            Delete
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
