import { useId, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/shared/lib/cn'

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
}

/**
 * Multi-line form field with validation error support.
 */
export function Textarea({
  label,
  error,
  helperText,
  id,
  rows = 3,
  className,
  ...props
}: TextareaProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const messageId = `${textareaId}-message`
  const hasError = Boolean(error)

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={textareaId}
          className="text-xs font-medium text-ink-primary"
        >
          {label}
          {props.required && <span className="text-danger ml-0.5">*</span>}
        </label>
      )}

      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={hasError}
        aria-describedby={error || helperText ? messageId : undefined}
        className={cn(
          'w-full px-3 py-2 bg-surface text-sm text-ink-primary placeholder:text-ink-muted',
          'border rounded-[var(--radius-control)] transition-colors duration-150 resize-y',
          'focus:outline-none focus:ring-2 focus:ring-offset-0',
          hasError
            ? 'border-danger focus:border-danger focus:ring-danger/20'
            : 'border-line-strong focus:border-brand focus:ring-brand/20',
          'disabled:bg-subtle disabled:text-ink-muted disabled:cursor-not-allowed',
          className,
        )}
        {...props}
      />

      {(error || helperText) && (
        <p
          id={messageId}
          role={hasError ? 'alert' : undefined}
          className={cn(
            'text-xs',
            hasError ? 'text-danger font-medium' : 'text-ink-muted',
          )}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  )
}
