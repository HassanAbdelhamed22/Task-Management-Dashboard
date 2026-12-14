import { Alert } from '@/shared/ui'
import { TASK_COLUMNS } from '../constants/taskColumns'
import { useTasks } from '../hooks/useTasks'
import { TaskColumn } from './TaskColumn'

/**
 * Main Kanban TaskBoard container scaffold.
 *
 * TODO (Practice):
 * - Add `TaskToolbar` for search & filtering (`filterTasks`).
 * - Add `TaskFormModal` for creating & editing tasks (`validateTaskForm`).
 * - Wire `useTaskDragAndDrop` to move tasks across Todo, In Progress, and Done.
 */
export function TaskBoard() {
  const { tasks, isLoading, error } = useTasks()

  return (
    <div className="flex flex-col gap-5">
      {error && (
        <Alert variant="error" title="Could not load tasks">
          {error}
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        {TASK_COLUMNS.map((column) => (
          <TaskColumn
            key={column.id}
            column={column}
            tasks={tasks.filter((task) => task.status === column.id)}
            isLoading={isLoading}
          />
        ))}
      </div>
    </div>
  )
}
