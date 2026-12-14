import { Button, Input, Modal, Select, Textarea } from '@/shared/ui'
import type { TaskFormValues, TaskValidationErrors } from '../types/task.types'

export interface TaskFormModalProps {
  isOpen: boolean
  mode: 'create' | 'edit'
  values: TaskFormValues
  errors?: TaskValidationErrors
  isSubmitting?: boolean
  onChange: (next: TaskFormValues) => void
  onSubmit: () => void
  onClose: () => void
}

/**
 * Create / Edit Task modal scaffold with validation error slots.
 *
 * TODO (Practice):
 * - Wire controlled form state, `validateTaskForm`, and submit handling.
 * - Support creating new tasks and editing existing ones.
 */
export function TaskFormModal({
  isOpen,
  mode,
  values,
  errors = {},
  isSubmitting = false,
  onChange,
  onSubmit,
  onClose,
}: TaskFormModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'create' ? 'Create New Task' : 'Edit Task'}
      description="Fill in the task details below."
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button isLoading={isSubmitting} onClick={onSubmit}>
            {mode === 'create' ? 'Create Task' : 'Save Changes'}
          </Button>
        </>
      }
    >
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
        className="flex flex-col gap-4"
      >
        <Input
          label="Title"
          required
          placeholder="e.g., Implement drag-and-drop"
          value={values.title}
          error={errors.title}
          onChange={(event) =>
            onChange({ ...values, title: event.target.value })
          }
        />

        <Textarea
          label="Description"
          placeholder="Add notes, acceptance criteria, or context..."
          value={values.description}
          error={errors.description}
          onChange={(event) =>
            onChange({ ...values, description: event.target.value })
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Select
            label="Status"
            value={values.status}
            error={errors.status}
            onChange={(event) =>
              onChange({
                ...values,
                status: event.target.value as TaskFormValues['status'],
              })
            }
            options={[
              { label: 'Todo', value: 'todo' },
              { label: 'In Progress', value: 'in_progress' },
              { label: 'Done', value: 'done' },
            ]}
          />

          <Select
            label="Priority"
            value={values.priority}
            error={errors.priority}
            onChange={(event) =>
              onChange({
                ...values,
                priority: event.target.value as TaskFormValues['priority'],
              })
            }
            options={[
              { label: 'Low', value: 'low' },
              { label: 'Medium', value: 'medium' },
              { label: 'High', value: 'high' },
            ]}
          />
        </div>

        <Input
          label="Due Date"
          type="date"
          value={values.dueDate}
          error={errors.dueDate}
          onChange={(event) =>
            onChange({ ...values, dueDate: event.target.value })
          }
        />
      </form>
    </Modal>
  )
}
