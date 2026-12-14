import { useState } from 'react'
import type { Task, TaskFormValues, TaskStatus } from '../types/task.types'

/**
 * Primary state hook scaffold for the tasks feature.
 *
 * TODO (Practice):
 * - Load initial tasks from `taskStorage` (or async API with `isLoading` / `error`).
 * - Implement `createTask`, `updateTask`, `deleteTask`, and `moveTask`.
 * - Persist task updates via `taskStorage` or `useLocalStorage`.
 */
export function useTasks() {
  const [tasks] = useState<Task[]>([])
  const [isLoading] = useState(false)
  const [error] = useState<string | null>(null)

  const createTask = (values: TaskFormValues) => {
    void values
  }

  const updateTask = (taskId: string, values: Partial<TaskFormValues>) => {
    void taskId
    void values
  }

  const deleteTask = (taskId: string) => {
    void taskId
  }

  const moveTask = (taskId: string, nextStatus: TaskStatus) => {
    void taskId
    void nextStatus
  }

  return {
    tasks,
    isLoading,
    error,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
  }
}
