import { useCallback, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Toast } from './components/Toast'
import { profile } from './data/profile'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggle } = useTheme()
  const [toast, setToast] = useState<string | null>(null)

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = profile.email
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setToast('Email copied to clipboard')
    window.setTimeout(() => setToast(null), 2200)
  }, [])

  return (
    <div className="page-bg min-h-screen">
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero onCopyEmail={copyEmail} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact onCopyEmail={copyEmail} />
      </main>
      <Toast message={toast} />
    </div>
  )
}
