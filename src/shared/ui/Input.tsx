import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: ReactNode
  rightElement?: ReactNode
}

/**
 * Form text/search input with built-in label, icon slot, and validation error message.
 */
export function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightElement,
  id,
  className,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const hasError = Boolean(error)

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-ink-primary"
        >
          {label}
          {props.required && <span className="text-danger ml-0.5">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 text-ink-muted flex items-center">
            {leftIcon}
          </span>
        )}

        <input
          id={inputId}
          aria-invalid={hasError}
          aria-describedby={error || helperText ? messageId : undefined}
          className={cn(
            'w-full h-9.5 bg-surface text-sm text-ink-primary placeholder:text-ink-muted',
            'border rounded-[var(--radius-control)] transition-colors duration-150',
            'focus:outline-none focus:ring-2 focus:ring-offset-0',
            leftIcon ? 'pl-9.5' : 'px-3',
            rightElement ? 'pr-9.5' : 'pr-3',
            hasError
              ? 'border-danger focus:border-danger focus:ring-danger/20'
              : 'border-line-strong focus:border-brand focus:ring-brand/20',
            'disabled:bg-subtle disabled:text-ink-muted disabled:cursor-not-allowed',
            className,
          )}
          {...props}
        />

        {rightElement && (
          <span className="absolute right-2.5 flex items-center">
            {rightElement}
          </span>
        )}
      </div>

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
