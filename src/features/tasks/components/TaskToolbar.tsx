import { Button, Input, Select } from '@/shared/ui'
import type { TaskFilterState } from '../types/task.types'

export interface TaskToolbarProps {
  filters: TaskFilterState
  onFiltersChange: (next: TaskFilterState) => void
  onOpenCreateModal: () => void
}

/**
 * Search, filter, and primary "New Task" action bar scaffold.
 *
 * TODO (Practice):
 * - Wire search input & status/priority select controls to `onFiltersChange`.
 * - Add a "Clear filters" reset button when any filter is active.
 */
export function TaskToolbar({
  filters,
  onFiltersChange,
  onOpenCreateModal,
}: TaskToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between bg-surface border border-line-default rounded-[var(--radius-card)] p-4 shadow-[var(--shadow-card)]">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
        <Input
          label="Search tasks"
          placeholder="Search by title or description..."
          value={filters.searchQuery}
          onChange={(event) =>
            onFiltersChange({ ...filters, searchQuery: event.target.value })
          }
        />

        <Select
          label="Status"
          value={filters.status}
          onChange={(event) =>
            onFiltersChange({
              ...filters,
              status: event.target.value as TaskFilterState['status'],
            })
          }
          options={[
            { label: 'All statuses', value: 'all' },
            { label: 'Todo', value: 'todo' },
            { label: 'In Progress', value: 'in_progress' },
            { label: 'Done', value: 'done' },
          ]}
        />

        <Select
          label="Priority"
          value={filters.priority}
          onChange={(event) =>
            onFiltersChange({
              ...filters,
              priority: event.target.value as TaskFilterState['priority'],
            })
          }
          options={[
            { label: 'All priorities', value: 'all' },
            { label: 'Low', value: 'low' },
            { label: 'Medium', value: 'medium' },
            { label: 'High', value: 'high' },
          ]}
        />
      </div>

      <Button onClick={onOpenCreateModal} className="shrink-0">
        + New Task
      </Button>
    </div>
  )
}
