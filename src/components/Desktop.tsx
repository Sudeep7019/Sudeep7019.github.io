import { AnimatePresence } from 'framer-motion'
import { AppContent } from './AppContent'
import { DesktopIcons } from './DesktopIcons'
import { Dock } from './Dock'
import { MenuBar } from './MenuBar'
import { Toast } from './Toast'
import { WindowFrame } from './WindowFrame'
import { useWindowManager } from '../os/WindowManager'

type DesktopProps = {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

export function Desktop({ theme, onToggleTheme }: DesktopProps) {
  const { windows, toast } = useWindowManager()

  return (
    <div className="wallpaper relative hidden h-full w-full overflow-hidden md:block">
      <MenuBar theme={theme} onToggleTheme={onToggleTheme} />
      <DesktopIcons />
      <div className="absolute inset-x-0 bottom-0 top-9">
        <AnimatePresence>
          {windows.map((win) => (
            <WindowFrame key={win.id} win={win}>
              <AppContent id={win.id} />
            </WindowFrame>
          ))}
        </AnimatePresence>
      </div>
      <Dock />
      <Toast message={toast} />
    </div>
  )
}
