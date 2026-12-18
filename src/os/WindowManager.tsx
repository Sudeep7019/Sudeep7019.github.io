import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { APP_META, APP_ORDER, type AppId, type WindowState } from './types'

type WindowManagerValue = {
  windows: WindowState[]
  focusedId: AppId | null
  openApp: (id: AppId) => void
  closeApp: (id: AppId) => void
  minimizeApp: (id: AppId) => void
  toggleMaximize: (id: AppId) => void
  focusApp: (id: AppId) => void
  moveWindow: (id: AppId, x: number, y: number) => void
  copyEmail: () => Promise<void>
  toast: string | null
}

const WindowManagerContext = createContext<WindowManagerValue | null>(null)

function initialWindows(): WindowState[] {
  return APP_ORDER.map((id, index) => {
    const meta = APP_META[id]
    const offset = index * 28
    return {
      id,
      title: meta.title,
      open: id === 'about',
      minimized: false,
      maximized: false,
      zIndex: id === 'about' ? 20 : 10 + index,
      x: 72 + offset,
      y: 72 + offset,
      width: meta.defaultSize.width,
      height: meta.defaultSize.height,
    }
  })
}

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<WindowState[]>(initialWindows)
  const [focusedId, setFocusedId] = useState<AppId | null>('about')
  const [toast, setToast] = useState<string | null>(null)
  const zCounter = useRef(30)

  const bringToFront = useCallback((id: AppId) => {
    zCounter.current += 1
    const nextZ = zCounter.current
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ, minimized: false } : w)),
    )
    setFocusedId(id)
  }, [])

  const openApp = useCallback(
    (id: AppId) => {
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id ? { ...w, open: true, minimized: false } : w,
        ),
      )
      bringToFront(id)
    },
    [bringToFront],
  )

  const closeApp = useCallback((id: AppId) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, open: false, minimized: false, maximized: false } : w,
      ),
    )
    setFocusedId((current) => (current === id ? null : current))
  }, [])

  const minimizeApp = useCallback((id: AppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w)),
    )
    setFocusedId((current) => (current === id ? null : current))
  }, [])

  const toggleMaximize = useCallback((id: AppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w)),
    )
    bringToFront(id)
  }, [bringToFront])

  const focusApp = useCallback(
    (id: AppId) => {
      setWindows((prev) => {
        const win = prev.find((w) => w.id === id)
        if (!win) return prev
        if (!win.open) {
          return prev.map((w) =>
            w.id === id ? { ...w, open: true, minimized: false } : w,
          )
        }
        if (win.minimized) {
          return prev.map((w) =>
            w.id === id ? { ...w, minimized: false } : w,
          )
        }
        return prev
      })
      bringToFront(id)
    },
    [bringToFront],
  )

  const moveWindow = useCallback((id: AppId, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, x, y } : w)),
    )
  }, [])

  const copyEmail = useCallback(async () => {
    const email = 'sudeepkp7019@gmail.com'
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = email
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setToast('Email copied')
    window.setTimeout(() => setToast(null), 2200)
  }, [])

  const value = useMemo(
    () => ({
      windows,
      focusedId,
      openApp,
      closeApp,
      minimizeApp,
      toggleMaximize,
      focusApp,
      moveWindow,
      copyEmail,
      toast,
    }),
    [
      windows,
      focusedId,
      openApp,
      closeApp,
      minimizeApp,
      toggleMaximize,
      focusApp,
      moveWindow,
      copyEmail,
      toast,
    ],
  )

  return (
    <WindowManagerContext.Provider value={value}>
      {children}
    </WindowManagerContext.Provider>
  )
}

export function useWindowManager() {
  const ctx = useContext(WindowManagerContext)
  if (!ctx) throw new Error('useWindowManager must be used within provider')
  return ctx
}
