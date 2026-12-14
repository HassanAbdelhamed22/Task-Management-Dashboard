import { Badge, EmptyState, TaskCardSkeleton } from '@/shared/ui'
import { cn } from '@/shared/lib/cn'
import type { TaskColumnConfig } from '../constants/taskColumns'
import type { Task, TaskStatus } from '../types/task.types'
import { TaskCard } from './TaskCard'

export interface TaskColumnProps {
  column: TaskColumnConfig
  tasks: readonly Task[]
  isLoading?: boolean
  isDropTarget?: boolean
  onDropTask?: (status: TaskStatus) => void
  onEditTask?: (task: Task) => void
  onDeleteTask?: (taskId: string) => void
}

/**
 * Droppable Kanban column scaffold for Todo, In Progress, and Done.
 *
 * TODO (Practice):
 * - Handle `onDragOver` (call `e.preventDefault()`), `onDragLeave`, and `onDrop`.
 * - Highlight the column when `isDropTarget` is true.
 */
export function TaskColumn({
  column,
  tasks,
  isLoading = false,
  isDropTarget = false,
  onDropTask,
  onEditTask,
  onDeleteTask,
}: TaskColumnProps) {
  return (
    <section
      aria-label={`${column.title} column`}
      onDragOver={(event) => event.preventDefault()}
      onDrop={() => onDropTask?.(column.id)}
      className={cn(
        'flex flex-col gap-3 rounded-[var(--radius-card)] bg-subtle/75 border border-line-default p-3.5 min-h-[320px] transition-colors',
        isDropTarget && 'border-brand bg-brand-subtle/40 ring-2 ring-brand/20',
      )}
    >
      <header className="flex items-center justify-between gap-2 px-1">
        <Badge variant={column.badgeVariant} dot>
          {column.title}
        </Badge>
        <span className="text-xs font-semibold text-ink-muted tabular-nums">
          {tasks.length}
        </span>
      </header>

      <div className="flex flex-col gap-3 flex-1">
        {isLoading ? (
          <>
            <TaskCardSkeleton />
            <TaskCardSkeleton />
          </>
        ) : tasks.length === 0 ? (
          <EmptyState
            title={`No ${column.title} tasks`}
            description={column.emptyMessage}
            className="flex-1"
          />
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
            />
          ))
        )}
      </div>
    </section>
  )
}
