import { useState } from 'react'
import type { TaskStatus } from '../types/task.types'

/**
 * Drag-and-drop interaction hook scaffold for Kanban columns.
 *
 * TODO (Practice):
 * - Track `draggedTaskId` and `activeDropStatus` state.
 * - Wire `onDragStart`, `onDragOver`, `onDragLeave`, `onDrop`, and `onDragEnd`.
 * - Call `onMoveTask(taskId, targetStatus)` on drop.
 */
export function useTaskDragAndDrop(
  onMoveTask: (taskId: string, nextStatus: TaskStatus) => void,
) {
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null)
  const [activeDropStatus, setActiveDropStatus] = useState<TaskStatus | null>(
    null,
  )

  const handleDragStart = (taskId: string) => {
    setDraggedTaskId(taskId)
  }

  const handleDrop = (targetStatus: TaskStatus) => {
    if (draggedTaskId) {
      onMoveTask(draggedTaskId, targetStatus)
    }
    setDraggedTaskId(null)
    setActiveDropStatus(null)
  }

  return {
    draggedTaskId,
    activeDropStatus,
    setActiveDropStatus,
    handleDragStart,
    handleDrop,
  }
}
