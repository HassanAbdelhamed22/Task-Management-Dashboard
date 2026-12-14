import type { TaskFormValues, TaskValidationErrors } from '../types/task.types'

/**
 * Form validation scaffold for task creation & editing.
 *
 * TODO (Practice):
 * - Validate `title` (required, min/max length).
 * - Validate `description` (optional or max length).
 * - Validate `dueDate` (valid date, not in the past if desired).
 */
export function validateTaskForm(
  values: TaskFormValues,
): TaskValidationErrors {
  void values
  return {}
}
