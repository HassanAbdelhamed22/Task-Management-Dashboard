import { useId, type SelectHTMLAttributes } from 'react'
import { cn } from '@/shared/lib/cn'
import type { SelectOption } from '@/shared/types/common.types'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  helperText?: string
  options?: readonly SelectOption[]
  placeholder?: string
}

/**
 * Styled native select dropdown for status, priority, and filter controls.
 */
export function Select({
  label,
  error,
  helperText,
  options,
  placeholder,
  id,
  className,
  children,
  ...props
}: SelectProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId
  const messageId = `${selectId}-message`
  const hasError = Boolean(error)

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="text-xs font-medium text-ink-primary"
        >
          {label}
          {props.required && <span className="text-danger ml-0.5">*</span>}
        </label>
      )}

      <select
        id={selectId}
        aria-invalid={hasError}
        aria-describedby={error || helperText ? messageId : undefined}
        className={cn(
          'w-full h-9.5 px-3 bg-surface text-sm text-ink-primary',
          'border rounded-[var(--radius-control)] transition-colors duration-150',
          'focus:outline-none focus:ring-2 focus:ring-offset-0 cursor-pointer',
          hasError
            ? 'border-danger focus:border-danger focus:ring-danger/20'
            : 'border-line-strong focus:border-brand focus:ring-brand/20',
          'disabled:bg-subtle disabled:text-ink-muted disabled:cursor-not-allowed',
          className,
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options
          ? options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))
          : children}
      </select>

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
