import type { Task } from '../types/task.types'

export const TASKS_STORAGE_KEY = 'taskflow.tasks.v1'

/**
 * Persistence & API service scaffold for tasks.
 *
 * TODO (Practice):
 * - Implement `loadTasks()` from LocalStorage (or simulated async API fetch).
 * - Implement `saveTasks(tasks)` to persist changes.
 * - Optionally simulate latency / errors to practice loading & error UI states.
 */
export const taskStorage = {
  loadTasks(): Task[] {
    return []
  },

  saveTasks(tasks: Task[]): void {
    void tasks
  },
}
