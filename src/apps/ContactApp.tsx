import { Copy, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from '../components/icons'
import { useWindowManager } from '../os/WindowManager'

export function ContactApp() {
  const { copyEmail } = useWindowManager()

  return (
    <div className="space-y-6 p-5 sm:p-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          Contact
        </p>
        <h2
          className="font-display mt-2 text-2xl tracking-tight"
          style={{ fontWeight: 700 }}
        >
          Let&apos;s connect.
        </h2>
        <p className="mt-2 text-sm text-muted">
          Immediate joiner · Open to onsite, hybrid, or remote roles across
          India.
        </p>
      </div>

      <div className="space-y-3">
        <a
          href={`mailto:${profile.email}`}
          className="flex items-center gap-3 rounded-2xl border border-theme bg-panel px-4 py-3 transition hover:bg-accent-soft"
        >
          <Mail size={16} className="text-accent" />
          <span className="text-sm">{profile.email}</span>
        </a>
        <button
          type="button"
          onClick={() => void copyEmail()}
          className="flex w-full items-center gap-3 rounded-2xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-obsidian transition hover:brightness-110"
        >
          <Copy size={16} />
          Copy email
        </button>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-2xl border border-theme bg-panel px-4 py-3 transition hover:bg-accent-soft"
        >
          <GitHubIcon size={16} />
          <span className="text-sm">GitHub · Sudeep7019</span>
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-2xl border border-theme bg-panel px-4 py-3 transition hover:bg-accent-soft"
        >
          <LinkedInIcon size={16} />
          <span className="text-sm">LinkedIn · Sudeep K P</span>
        </a>
      </div>
    </div>
  )
}
