import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { useWindowManager } from '../os/WindowManager'
import { APP_META } from '../os/types'

type MenuBarProps = {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

export function MenuBar({ theme, onToggleTheme }: MenuBarProps) {
  const { focusedId, windows } = useWindowManager()
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const focused = windows.find((w) => w.id === focusedId && w.open && !w.minimized)
  const activeTitle = focused ? APP_META[focused.id].title : profile.osName

  const time = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  })
  const date = now.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'Asia/Kolkata',
  })

  return (
    <header className="glass relative z-[120] flex h-9 items-center justify-between border-b border-theme px-3 text-[13px]">
      <div className="flex min-w-0 items-center gap-3">
        <span className="font-display shrink-0 tracking-tight" style={{ fontWeight: 700 }}>
          {profile.osName}
        </span>
        <span className="hidden truncate text-muted sm:inline">{activeTitle}</span>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <span className="hidden items-center gap-1.5 rounded-full border border-theme bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] text-accent sm:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {profile.availability}
        </span>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} wallpaper`}
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-theme transition hover:bg-accent-soft"
        >
          {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
        </button>
        <div className="hidden text-right font-mono text-[11px] leading-tight text-muted sm:block">
          <div>{date}</div>
          <div className="text-[var(--fg)]">{time} IST</div>
        </div>
        <div className="font-mono text-[11px] sm:hidden">{time}</div>
      </div>
    </header>
  )
}
