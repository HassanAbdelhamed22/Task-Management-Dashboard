import type { ReactNode } from 'react'
import { Button } from '@/shared/ui'

export interface DashboardLayoutProps {
  title?: string
  subtitle?: string
  isDark: boolean
  onToggleTheme: () => void
  headerActions?: ReactNode
  children: ReactNode
}

/**
 * Responsive application shell with sticky top bar and centered workspace container.
 */
export function DashboardLayout({
  title = 'TaskFlow',
  subtitle = 'Feature-Based Task Management Dashboard',
  isDark,
  onToggleTheme,
  headerActions,
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink-primary">
      <header className="sticky top-0 z-30 border-b border-line-default bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] bg-brand text-white font-bold text-sm shadow-xs"
            >
              TF
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-ink-primary">
                {title}
              </h1>
              <p className="text-xs text-ink-muted">{subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {headerActions}
            <Button
              variant="secondary"
              size="sm"
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
            >
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  )
}
