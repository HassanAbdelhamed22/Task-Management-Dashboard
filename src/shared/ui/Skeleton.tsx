import type { HTMLAttributes } from 'react'
import { cn } from '@/shared/lib/cn'

export type SkeletonProps = HTMLAttributes<HTMLDivElement>

/**
 * Animated loading placeholder block for async data states.
 */
export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-[var(--radius-control)] bg-muted/70',
        className,
      )}
      {...props}
    />
  )
}

/**
 * Pre-composed skeleton matching a Kanban task card layout.
 */
export function TaskCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-surface border border-line-default rounded-[var(--radius-card)] p-4 space-y-3 shadow-[var(--shadow-card)]"
    >
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="h-4 w-12" />
      </div>
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-2/3" />
      <div className="pt-2 border-t border-line-default flex items-center justify-between">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-6 w-14" />
      </div>
    </div>
  )
}
