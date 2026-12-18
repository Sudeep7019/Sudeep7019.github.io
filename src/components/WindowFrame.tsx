import { motion, useDragControls } from 'framer-motion'
import type { ReactNode } from 'react'
import type { WindowState } from '../os/types'
import { useWindowManager } from '../os/WindowManager'

type WindowFrameProps = {
  win: WindowState
  children: ReactNode
}

export function WindowFrame({ win, children }: WindowFrameProps) {
  const { focusedId, focusApp, closeApp, minimizeApp, toggleMaximize, moveWindow } =
    useWindowManager()
  const controls = useDragControls()
  const focused = focusedId === win.id

  if (!win.open || win.minimized) return null

  const maximizedStyle = win.maximized
    ? {
        top: 36,
        left: 8,
        right: 8,
        bottom: 96,
        width: 'auto' as const,
        height: 'auto' as const,
        x: 0,
        y: 0,
      }
    : {
        top: win.y,
        left: win.x,
        width: win.width,
        height: win.height,
      }

  return (
    <motion.div
      key={win.id}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
      drag={!win.maximized}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0.05}
      onDragEnd={(_, info) => {
        moveWindow(
          win.id,
          Math.max(-20, win.x + info.offset.x),
          Math.max(8, win.y + info.offset.y),
        )
      }}
      style={{
        position: 'absolute',
        zIndex: win.zIndex,
        ...maximizedStyle,
      }}
      className={`window-chrome flex flex-col overflow-hidden rounded-2xl ${
        focused ? 'ring-1 ring-cyan-400/30' : ''
      }`}
      onMouseDown={() => focusApp(win.id)}
    >
      <div
        className="relative flex h-10 shrink-0 cursor-grab items-center border-b border-theme px-3 active:cursor-grabbing"
        onPointerDown={(e) => {
          focusApp(win.id)
          if (!win.maximized) controls.start(e)
        }}
        onDoubleClick={() => toggleMaximize(win.id)}
      >
        <div className="relative z-10 flex items-center gap-2">
          <button
            type="button"
            aria-label="Close"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation()
              closeApp(win.id)
            }}
            className="h-3 w-3 rounded-full transition hover:brightness-110"
            style={{ background: 'var(--traffic-close)' }}
          />
          <button
            type="button"
            aria-label="Minimize"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation()
              minimizeApp(win.id)
            }}
            className="h-3 w-3 rounded-full transition hover:brightness-110"
            style={{ background: 'var(--traffic-min)' }}
          />
          <button
            type="button"
            aria-label="Maximize"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation()
              toggleMaximize(win.id)
            }}
            className="h-3 w-3 rounded-full transition hover:brightness-110"
            style={{ background: 'var(--traffic-max)' }}
          />
        </div>
        <p className="pointer-events-none absolute inset-x-0 text-center text-xs font-medium">
          {win.title}
        </p>
      </div>
      <div className="no-scrollbar min-h-0 flex-1 overflow-auto bg-panel-solid/40">
        {children}
      </div>
    </motion.div>
  )
}
