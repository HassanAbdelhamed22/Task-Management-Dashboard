import { useState } from 'react'
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Modal,
  Select,
  Spinner,
  TaskCardSkeleton,
  Textarea,
} from '@/shared/ui'

const COLOR_SWATCHES = [
  { name: 'Canvas', token: 'bg-canvas', hex: '--ds-bg-canvas' },
  { name: 'Surface', token: 'bg-surface', hex: '--ds-bg-surface' },
  { name: 'Subtle', token: 'bg-subtle', hex: '--ds-bg-subtle' },
  { name: 'Brand', token: 'bg-brand', hex: '--ds-brand' },
  { name: 'Danger', token: 'bg-danger', hex: '--ds-danger' },
  { name: 'Warning', token: 'bg-warning', hex: '--ds-warning' },
  { name: 'Success', token: 'bg-success', hex: '--ds-success' },
  { name: 'Info', token: 'bg-info', hex: '--ds-info' },
] as const

/**
 * Interactive reference gallery for the TaskFlow Tailwind Design System.
 */
export function DesignSystemShowcase() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchSample, setSearchSample] = useState('')

  return (
    <div className="space-y-8">
      <Alert variant="info" title="Design System Ready">
        All semantic tokens live in{' '}
        <code className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-surface border border-line-default">
          src/styles/tokens.css
        </code>{' '}
        and reusable UI primitives live in{' '}
        <code className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-surface border border-line-default">
          src/shared/ui
        </code>
        . Switch to the <strong>Board Scaffold</strong> tab above when you are
        ready to start coding your task features.
      </Alert>

      {/* Color Tokens */}
      <section className="space-y-3">
        <div>
          <h2 className="text-base font-semibold text-ink-primary">
            Color Tokens
          </h2>
          <p className="text-xs text-ink-secondary">
            Semantic surfaces, brand accents, and feedback colors (auto-adapted
            for light &amp; dark themes).
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {COLOR_SWATCHES.map((swatch) => (
            <Card key={swatch.name} padding="sm" className="space-y-2">
              <div
                className={`h-11 w-full rounded-[var(--radius-control)] border border-line-default ${swatch.token}`}
              />
              <div>
                <p className="text-xs font-semibold text-ink-primary">
                  {swatch.name}
                </p>
                <p className="text-[11px] font-mono text-ink-muted truncate">
                  {swatch.token}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Badges & Buttons */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card padding="lg" className="space-y-4">
          <div>
            <CardTitle className="text-base">
              Status &amp; Priority Badges
            </CardTitle>
            <CardDescription>
              Dedicated semantic pills for Todo, In Progress, Done, and task
              priorities.
            </CardDescription>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant="todo" dot>
              Todo
            </Badge>
            <Badge variant="in-progress" dot>
              In Progress
            </Badge>
            <Badge variant="done" dot>
              Done
            </Badge>
            <Badge variant="info" size="sm" dot>
              Low Priority
            </Badge>
            <Badge variant="warning" size="sm" dot>
              Medium Priority
            </Badge>
            <Badge variant="danger" size="sm" dot>
              High Priority
            </Badge>
            <Badge variant="brand">Feature</Badge>
          </div>
        </Card>

        <Card padding="lg" className="space-y-4">
          <div>
            <CardTitle className="text-base">Buttons &amp; Actions</CardTitle>
            <CardDescription>
              Primary, secondary, ghost, danger, and loading button states.
            </CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="primary">Create Task</Button>
            <Button variant="secondary">Cancel</Button>
            <Button variant="ghost">Edit</Button>
            <Button variant="danger">Delete</Button>
            <Button variant="primary" isLoading>
              Saving
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsModalOpen(true)}
            >
              Open Modal Preview
            </Button>
          </div>
        </Card>
      </section>

      {/* Form Inputs & Validation */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card padding="lg" className="space-y-4">
          <div>
            <CardTitle className="text-base">
              Form Controls &amp; Validation
            </CardTitle>
            <CardDescription>
              Accessible inputs, selects, and textareas with error states.
            </CardDescription>
          </div>

          <div className="space-y-3">
            <Input
              label="Search tasks"
              placeholder="Filter by title or description..."
              value={searchSample}
              onChange={(event) => setSearchSample(event.target.value)}
              helperText="Supports instant client-side filtering."
            />

            <Input
              label="Task Title"
              required
              defaultValue=""
              placeholder="Enter task title"
              error="Task title must be at least 3 characters."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Select
                label="Status"
                defaultValue="in_progress"
                options={[
                  { label: 'Todo', value: 'todo' },
                  { label: 'In Progress', value: 'in_progress' },
                  { label: 'Done', value: 'done' },
                ]}
              />
              <Select
                label="Priority"
                defaultValue="high"
                options={[
                  { label: 'Low', value: 'low' },
                  { label: 'Medium', value: 'medium' },
                  { label: 'High', value: 'high' },
                ]}
              />
            </div>

            <Textarea
              label="Description"
              placeholder="Write acceptance criteria..."
            />
          </div>
        </Card>

        {/* Cards, Dragging State, Loading & Errors */}
        <Card padding="lg" className="space-y-4">
          <div>
            <CardTitle className="text-base">
              Cards, Loading &amp; Feedback States
            </CardTitle>
            <CardDescription>
              Interactive card states, drag-and-drop elevation, skeletons, and
              API error banners.
            </CardDescription>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Card interactive padding="md">
              <CardHeader>
                <Badge variant="warning" size="sm" dot>
                  Medium
                </Badge>
                <span className="text-[11px] text-ink-muted">Dec 20</span>
              </CardHeader>
              <CardContent>
                <CardTitle>Default Task Card</CardTitle>
                <p className="mt-1 text-xs text-ink-secondary">
                  Hover to preview elevation shadow and grab cursor.
                </p>
              </CardContent>
              <CardFooter>
                <Badge variant="todo" size="sm">
                  Todo
                </Badge>
                <span className="text-[11px] text-ink-muted">Edit</span>
              </CardFooter>
            </Card>

            <Card interactive isDragging padding="md">
              <CardHeader>
                <Badge variant="danger" size="sm" dot>
                  High
                </Badge>
                <span className="text-[11px] text-ink-muted">Dragging</span>
              </CardHeader>
              <CardContent>
                <CardTitle>Active Drag State</CardTitle>
                <p className="mt-1 text-xs text-ink-secondary">
                  Subtle tilt, ring highlight, and elevated drag shadow.
                </p>
              </CardContent>
              <CardFooter>
                <Badge variant="in-progress" size="sm">
                  In Progress
                </Badge>
                <Spinner size="sm" className="text-brand" />
              </CardFooter>
            </Card>
          </div>

          <TaskCardSkeleton />

          <Alert
            variant="error"
            title="API Error Example"
            action={
              <Button size="sm" variant="secondary">
                Retry
              </Button>
            }
          >
            Failed to sync tasks. Check your connection and try again.
          </Alert>

          <EmptyState
            title="No tasks match your filters"
            description="Try clearing your search query or switching status filters."
          />
        </Card>
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Modal Dialog Preview"
        description="Use this reusable Modal primitive for TaskFormModal and delete confirmations."
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Close
            </Button>
            <Button onClick={() => setIsModalOpen(false)}>Got it</Button>
          </>
        }
      >
        <p className="text-sm text-ink-secondary leading-relaxed">
          Press <kbd className="px-1.5 py-0.5 text-xs bg-subtle border border-line-default rounded">Esc</kbd>{' '}
          or click outside the panel to dismiss this modal.
        </p>
      </Modal>
    </div>
  )
}
