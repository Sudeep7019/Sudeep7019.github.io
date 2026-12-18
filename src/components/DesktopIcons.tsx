import {
  Briefcase,
  FolderKanban,
  Mail,
  TerminalSquare,
  UserRound,
  Wrench,
} from 'lucide-react'
import { APP_ORDER, type AppId } from '../os/types'
import { useWindowManager } from '../os/WindowManager'

const ICONS: Record<AppId, typeof UserRound> = {
  about: UserRound,
  experience: Briefcase,
  projects: FolderKanban,
  skills: Wrench,
  terminal: TerminalSquare,
  contact: Mail,
}

const LABELS: Record<AppId, string> = {
  about: 'About Me',
  experience: 'Experience',
  projects: 'Projects',
  skills: 'Skills',
  terminal: 'Terminal',
  contact: 'Contact',
}

export function DesktopIcons() {
  const { focusApp } = useWindowManager()

  return (
    <div className="absolute left-4 top-14 z-10 hidden flex-col gap-3 md:flex">
      {APP_ORDER.map((id) => {
        const Icon = ICONS[id]
        return (
          <button
            key={id}
            type="button"
            onDoubleClick={() => focusApp(id)}
            onClick={() => focusApp(id)}
            className="group flex w-20 flex-col items-center gap-1 rounded-xl p-2 text-center transition hover:bg-white/10"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/25 text-white shadow-lg backdrop-blur">
              <Icon size={20} />
            </span>
            <span className="text-[11px] leading-tight text-white drop-shadow">
              {LABELS[id]}
            </span>
          </button>
        )
      })}
    </div>
  )
}
