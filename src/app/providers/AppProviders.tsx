import type { ReactNode } from 'react'

export interface AppProvidersProps {
  children: ReactNode
}

/**
 * Root providers composition point (e.g., ThemeProvider, TasksProvider, ToastProvider).
 */
export function AppProviders({ children }: AppProvidersProps) {
  return <>{children}</>
}
