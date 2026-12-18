import { motion } from 'framer-motion'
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
  about: 'About',
  experience: 'Experience',
  projects: 'Projects',
  skills: 'Skills',
  terminal: 'Terminal',
  contact: 'Contact',
}

type DockProps = {
  mobile?: boolean
  activeMobile?: AppId
  onMobileSelect?: (id: AppId) => void
}

export function Dock({ mobile = false, activeMobile, onMobileSelect }: DockProps) {
  const { windows, focusApp } = useWindowManager()

  return (
    <div
      className={`pointer-events-none absolute inset-x-0 z-[110] flex justify-center ${
        mobile ? 'bottom-3 px-3' : 'bottom-4'
      }`}
    >
      <div className="pointer-events-auto dock-glass flex items-end gap-1 rounded-2xl border border-theme px-2 py-2 shadow-2xl sm:gap-1.5 sm:px-3 sm:py-2.5">
        {APP_ORDER.map((id) => {
          const Icon = ICONS[id]
          const win = windows.find((w) => w.id === id)
          const isOpen = Boolean(win?.open && !win.minimized)
          const isActive = mobile ? activeMobile === id : isOpen
          const hasDot = Boolean(win?.open)

          return (
            <motion.button
              key={id}
              type="button"
              aria-label={LABELS[id]}
              onClick={() => {
                if (mobile && onMobileSelect) onMobileSelect(id)
                else focusApp(id)
              }}
              className="group relative flex flex-col items-center"
              whileHover={mobile ? undefined : { y: -8, scale: 1.18 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            >
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition sm:h-12 sm:w-12 ${
                  isActive
                    ? 'border-transparent bg-accent-soft text-accent'
                    : 'border-theme bg-panel-solid text-[var(--fg)] group-hover:bg-accent-soft'
                }`}
              >
                <Icon size={20} />
              </span>
              {!mobile ? (
                <span className="pointer-events-none absolute -top-8 hidden rounded-md border border-theme bg-panel-solid px-2 py-0.5 text-[10px] opacity-0 shadow group-hover:opacity-100 sm:block">
                  {LABELS[id]}
                </span>
              ) : (
                <span className="mt-1 text-[9px] text-muted">{LABELS[id]}</span>
              )}
              <span
                className={`mt-1 h-1 w-1 rounded-full ${
                  hasDot || (mobile && isActive) ? 'bg-accent' : 'bg-transparent'
                }`}
              />
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
