import type { HTMLAttributes } from 'react'
import { cn } from '@/shared/lib/cn'

export type BadgeVariant =
  | 'neutral'
  | 'brand'
  | 'todo'
  | 'in-progress'
  | 'done'
  | 'danger'
  | 'warning'
  | 'info'

export type BadgeSize = 'sm' | 'md'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-subtle text-ink-secondary border-line-default',
  brand: 'bg-brand-subtle text-brand border-brand-border',
  todo: 'bg-status-todo-bg text-status-todo-text border-line-default',
  'in-progress':
    'bg-status-progress-bg text-status-progress-text border-info-border',
  done: 'bg-status-done-bg text-status-done-text border-success-border',
  danger: 'bg-danger-subtle text-danger border-danger-border',
  warning: 'bg-warning-subtle text-warning border-warning-border',
  info: 'bg-info-subtle text-info border-info-border',
}

const DOT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-ink-muted',
  brand: 'bg-brand',
  todo: 'bg-status-todo-dot',
  'in-progress': 'bg-status-progress-dot',
  done: 'bg-status-done-dot',
  danger: 'bg-danger',
  warning: 'bg-warning',
  info: 'bg-info',
}

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[11px] gap-1.5',
  md: 'px-2.5 py-1 text-xs gap-1.5',
}

/**
 * Semantic status & priority pill badge.
 */
export function Badge({
  variant = 'neutral',
  size = 'md',
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-medium border rounded-[var(--radius-badge)] leading-none',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn('h-1.5 w-1.5 rounded-full shrink-0', DOT_CLASSES[variant])}
        />
      )}
      {children}
    </span>
  )
}
