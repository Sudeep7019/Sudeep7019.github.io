import { AboutApp } from '../apps/AboutApp'
import { ContactApp } from '../apps/ContactApp'
import { ExperienceApp } from '../apps/ExperienceApp'
import { ProjectsApp } from '../apps/ProjectsApp'
import { SkillsApp } from '../apps/SkillsApp'
import { TerminalApp } from '../apps/TerminalApp'
import type { AppId } from '../os/types'

export function AppContent({ id }: { id: AppId }) {
  switch (id) {
    case 'about':
      return <AboutApp />
    case 'experience':
      return <ExperienceApp />
    case 'projects':
      return <ProjectsApp />
    case 'skills':
      return <SkillsApp />
    case 'terminal':
      return <TerminalApp />
    case 'contact':
      return <ContactApp />
    default:
      return null
  }
}
