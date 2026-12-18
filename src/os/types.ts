export type AppId =
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'terminal'
  | 'contact'

export type WindowState = {
  id: AppId
  title: string
  open: boolean
  minimized: boolean
  maximized: boolean
  zIndex: number
  x: number
  y: number
  width: number
  height: number
}

export const APP_META: Record<
  AppId,
  { title: string; dockLabel: string; defaultSize: { width: number; height: number } }
> = {
  about: {
    title: 'About Me',
    dockLabel: 'About',
    defaultSize: { width: 640, height: 520 },
  },
  experience: {
    title: 'Experience',
    dockLabel: 'Experience',
    defaultSize: { width: 720, height: 560 },
  },
  projects: {
    title: 'Projects',
    dockLabel: 'Projects',
    defaultSize: { width: 780, height: 580 },
  },
  skills: {
    title: 'Skills',
    dockLabel: 'Skills',
    defaultSize: { width: 700, height: 520 },
  },
  terminal: {
    title: 'Terminal',
    dockLabel: 'Terminal',
    defaultSize: { width: 680, height: 460 },
  },
  contact: {
    title: 'Contact',
    dockLabel: 'Contact',
    defaultSize: { width: 520, height: 420 },
  },
}

export const APP_ORDER: AppId[] = [
  'about',
  'experience',
  'projects',
  'skills',
  'terminal',
  'contact',
]
