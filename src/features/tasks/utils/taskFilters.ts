import type { Task, TaskFilterState } from '../types/task.types'

/**
 * Search & filter helper scaffold.
 *
 * TODO (Practice):
 * - Match `searchQuery` case-insensitively against `title` and `description`.
 * - Filter by `status` and `priority` when not set to `'all'`.
 */
export function filterTasks(
  tasks: readonly Task[],
  filters: TaskFilterState,
): Task[] {
  void filters
  return [...tasks]
}
