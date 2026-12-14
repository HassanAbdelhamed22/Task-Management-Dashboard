import type { SVGProps } from 'react'
import { cn } from '@/shared/lib/cn'

export type SpinnerSize = 'sm' | 'md' | 'lg'

export interface SpinnerProps extends SVGProps<SVGSVGElement> {
  size?: SpinnerSize
  label?: string
}

const SIZE_CLASSES: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-7 w-7',
}

/**
 * Accessible loading indicator built with Tailwind CSS.
 */
export function Spinner({
  size = 'md',
  label = 'Loading...',
  className,
  ...props
}: SpinnerProps) {
  return (
    <svg
      role="status"
      aria-label={label}
      viewBox="0 0 24 24"
      fill="none"
      className={cn('animate-spin text-current', SIZE_CLASSES[size], className)}
      {...props}
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3.5"
      />
      <path
        className="opacity-85"
        fill="currentColor"
        d="M4 12a8 8 0 0 1 8-8v3.5a4.5 4.5 0 0 0-4.5 4.5H4Z"
      />
    </svg>
  )
}
