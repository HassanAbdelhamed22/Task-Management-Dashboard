import { useState } from "react";
import type { Task, TaskFormValues, TaskStatus } from "../types/task.types";

/**
 * Primary state hook scaffold for the tasks feature.
 *
 * TODO (Practice):
 * - Load initial tasks from `taskStorage` (or async API with `isLoading` / `error`).
 * - Implement `createTask`, `updateTask`, `deleteTask`, and `moveTask`.
 * - Persist task updates via `taskStorage` or `useLocalStorage`.
 */
export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading] = useState(false);
  const [error] = useState<string | null>(null);

  const createTask = (values: TaskFormValues) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      ...values,
      createdAt: new Date().toISOString(),
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const updateTask = (taskId: string, values: Partial<TaskFormValues>) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              ...values,
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    );
  };

  const deleteTask = (taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  const moveTask = (taskId: string, nextStatus: TaskStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: nextStatus,
              updatedAt: new Date().toISOString(),
            }
          : task,
      ),
    );
  };

  return {
    tasks,
    isLoading,
    error,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
  };
}
