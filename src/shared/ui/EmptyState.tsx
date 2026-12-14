import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

export interface EmptyStateProps {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

/**
 * Placeholder view for empty Kanban columns or zero search/filter results.
 */
export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center px-4 py-8',
        'border border-dashed border-line-strong rounded-[var(--radius-card)] bg-surface/50',
        className,
      )}
    >
      {icon && (
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-subtle text-ink-muted">
          {icon}
        </div>
      )}
      <p className="text-sm font-semibold text-ink-primary">{title}</p>
      {description && (
        <p className="mt-1 max-w-xs text-xs text-ink-muted leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
