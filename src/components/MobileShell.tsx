import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { APP_META, type AppId } from '../os/types'
import { useWindowManager } from '../os/WindowManager'
import { AppContent } from './AppContent'
import { Dock } from './Dock'
import { Toast } from './Toast'

type MobileShellProps = {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

export function MobileShell({ theme, onToggleTheme }: MobileShellProps) {
  const { toast, focusApp } = useWindowManager()
  const [active, setActive] = useState<AppId>('about')
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const time = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  })

  return (
    <div className="wallpaper relative flex h-full w-full flex-col overflow-hidden md:hidden">
      <header className="glass flex h-11 items-center justify-between border-b border-theme px-3">
        <div className="min-w-0">
          <p className="font-display text-sm" style={{ fontWeight: 700 }}>
            {profile.osName}
          </p>
          <p className="truncate text-[11px] text-muted">
            {APP_META[active].title}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-theme bg-accent-soft px-2 py-0.5 font-mono text-[9px] text-accent">
            {profile.availability}
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-theme"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <span className="font-mono text-[11px]">{time}</span>
        </div>
      </header>

      <main className="no-scrollbar min-h-0 flex-1 overflow-auto pb-28">
        <div className="min-h-full bg-panel-solid/55">
          <AppContent id={active} />
        </div>
      </main>

      <Dock
        mobile
        activeMobile={active}
        onMobileSelect={(id) => {
          setActive(id)
          focusApp(id)
        }}
      />
      <Toast message={toast} />
    </div>
  )
}
