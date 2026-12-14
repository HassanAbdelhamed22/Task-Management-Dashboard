import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

export type AlertVariant = 'info' | 'success' | 'warning' | 'error'

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant
  title?: string
  action?: ReactNode
}

const VARIANT_CLASSES: Record<AlertVariant, string> = {
  info: 'bg-info-subtle border-info-border text-ink-primary',
  success: 'bg-success-subtle border-success-border text-ink-primary',
  warning: 'bg-warning-subtle border-warning-border text-ink-primary',
  error: 'bg-danger-subtle border-danger-border text-ink-primary',
}

const ACCENT_CLASSES: Record<AlertVariant, string> = {
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-danger',
}

/**
 * Feedback banner for API errors, offline notices, and confirmation messages.
 */
export function Alert({
  variant = 'info',
  title,
  action,
  className,
  children,
  ...props
}: AlertProps) {
  return (
    <div
      role={variant === 'error' || variant === 'warning' ? 'alert' : 'status'}
      className={cn(
        'flex items-start justify-between gap-3 px-4 py-3 border rounded-[var(--radius-card)] text-sm',
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    >
      <div className="flex flex-col gap-0.5">
        {title && (
          <p className={cn('font-semibold text-sm', ACCENT_CLASSES[variant])}>
            {title}
          </p>
        )}
        <div className="text-xs text-ink-secondary leading-relaxed">
          {children}
        </div>
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
