import { useEffect, useState } from 'react'
import { DesignSystemShowcase } from '@/features/design-system'
import { TaskBoard } from '@/features/tasks'
import { Button } from '@/shared/ui'
import { DashboardLayout } from './layouts/DashboardLayout'
import { AppProviders } from './providers/AppProviders'

type ActiveView = 'design-system' | 'board'

export function App() {
  const [activeView, setActiveView] = useState<ActiveView>('design-system')
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  return (
    <AppProviders>
      <DashboardLayout
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        headerActions={
          <div className="inline-flex rounded-[var(--radius-control)] bg-subtle p-1 border border-line-default">
            <Button
              size="sm"
              variant={activeView === 'design-system' ? 'primary' : 'ghost'}
              onClick={() => setActiveView('design-system')}
            >
              Design System
            </Button>
            <Button
              size="sm"
              variant={activeView === 'board' ? 'primary' : 'ghost'}
              onClick={() => setActiveView('board')}
            >
              Board Scaffold
            </Button>
          </div>
        }
      >
        {activeView === 'design-system' ? (
          <DesignSystemShowcase />
        ) : (
          <TaskBoard />
        )}
      </DashboardLayout>
    </AppProviders>
  )
}

export default App
