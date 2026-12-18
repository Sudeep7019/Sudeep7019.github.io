import { ArrowRight, Copy, GraduationCap } from 'lucide-react'
import { profile } from '../data/profile'
import { useWindowManager } from '../os/WindowManager'
import type { AppId } from '../os/types'

export function AboutApp() {
  const { openApp, copyEmail } = useWindowManager()

  const shortcuts: { id: AppId; label: string }[] = [
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'terminal', label: 'Terminal' },
  ]

  return (
    <div className="space-y-6 p-5 sm:p-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          Welcome
        </p>
        <h1
          className="font-display mt-2 text-3xl tracking-tight sm:text-4xl"
          style={{ fontWeight: 800 }}
        >
          {profile.name}
        </h1>
        <p className="mt-2 text-lg text-muted">{profile.headline}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-theme bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {profile.badge}
          </span>
          <span className="rounded-full border border-theme px-3 py-1 text-xs text-muted">
            {profile.location}
          </span>
        </div>
      </div>

      <p className="text-[15px] leading-relaxed text-muted">{profile.summary}</p>

      <div className="rounded-2xl border border-theme bg-accent-soft/40 p-4">
        <div className="mb-2 inline-flex items-center gap-2 text-accent">
          <GraduationCap size={16} />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
            Education
          </span>
        </div>
        <p className="font-medium">{profile.education.school}</p>
        <p className="mt-1 text-sm text-muted">
          {profile.education.degree} · {profile.education.place}
        </p>
        <p className="mt-2 font-mono text-sm text-accent">
          CGPA {profile.education.cgpa}
        </p>
      </div>

      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          Target roles
        </p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {profile.targetRoles.map((role) => (
            <li
              key={role}
              className="rounded-full border border-theme px-3 py-1 text-xs"
            >
              {role}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-2">
        {shortcuts.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openApp(item.id)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-theme bg-panel px-3.5 py-2 text-sm transition hover:bg-accent-soft"
          >
            Open {item.label}
            <ArrowRight size={14} />
          </button>
        ))}
        <button
          type="button"
          onClick={() => void copyEmail()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2 text-sm font-semibold text-obsidian transition hover:brightness-110"
        >
          <Copy size={14} />
          Copy email
        </button>
      </div>
    </div>
  )
}
