import { Alert } from "@/shared/ui";
import { TASK_COLUMNS } from "../constants/taskColumns";
import { useTasks } from "../hooks/useTasks";
import { TaskColumn } from "./TaskColumn";
import { useState } from "react";
import type { Task, TaskFormValues } from "../types/task.types";
import { TaskToolbar } from "./TaskToolbar";
import { TaskFormModal } from "./TaskFormModal";

/**
 * Main Kanban TaskBoard container scaffold.
 *
 * TODO (Practice):
 * - Add `TaskToolbar` for search & filtering (`filterTasks`).
 * - Add `TaskFormModal` for creating & editing tasks (`validateTaskForm`).
 * - Wire `useTaskDragAndDrop` to move tasks across Todo, In Progress, and Done.
 */
const DEFAULT_FORM_VALUES: TaskFormValues = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  dueDate: "",
};

export function TaskBoard() {
  const { tasks, isLoading, error, createTask, updateTask, deleteTask } =
    useTasks();

  const [isOpen, setIsOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const modalMode = editingTask ? "edit" : "create";

  const [formValues, setFormValues] =
    useState<TaskFormValues>(DEFAULT_FORM_VALUES);

  const handleOpenCreateModal = () => {
    setFormValues(DEFAULT_FORM_VALUES);
    setEditingTask(null);
    setIsOpen(true);
  };

  const handleCloseModal = () => setIsOpen(false);

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setFormValues({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate ?? "",
    });
    setIsOpen(true);
  };

  const handleFormSubmit = async () => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, formValues);
      } else {
        await createTask(formValues);
      }
      setIsOpen(false);
    } catch (error) {
      console.error("Failed to save task:", error);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {error && (
        <Alert variant="error" title="Could not load tasks">
          {error}
        </Alert>
      )}

      <TaskToolbar
        filters={{ searchQuery: "", status: "all", priority: "all" }}
        onFiltersChange={() => {}}
        onOpenCreateModal={handleOpenCreateModal}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        {TASK_COLUMNS.map((column) => (
          <TaskColumn
            key={column.id}
            column={column}
            tasks={tasks.filter((task) => task.status === column.id)}
            isLoading={isLoading}
            onEditTask={handleEditTask}
            onDeleteTask={deleteTask}
          />
        ))}
      </div>

      <TaskFormModal
        isOpen={isOpen}
        mode={modalMode}
        values={formValues}
        onSubmit={handleFormSubmit}
        onClose={handleCloseModal}
        onChange={setFormValues}
      />
    </div>
  );
}
