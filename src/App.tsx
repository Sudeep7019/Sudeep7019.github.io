import { Desktop } from './components/Desktop'
import { MobileShell } from './components/MobileShell'
import { useTheme } from './hooks/useTheme'
import { WindowManagerProvider } from './os/WindowManager'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <WindowManagerProvider>
      <div className="h-[100dvh] w-full overflow-hidden">
        <Desktop theme={theme} onToggleTheme={toggle} />
        <MobileShell theme={theme} onToggleTheme={toggle} />
      </div>
    </WindowManagerProvider>
  )
}
