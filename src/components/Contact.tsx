import { Check, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './icons'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = profile.email
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <section
      id="contact"
      className="section-pad scroll-mt-24 border-t border-theme py-20 sm:py-28"
      style={{
        background: `
          radial-gradient(ellipse 50% 60% at 80% 20%, var(--hero-glow), transparent 55%),
          var(--surface)
        `,
      }}
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Contact
        </p>
        <h2
          className="font-display mt-3 max-w-xl text-3xl tracking-tight sm:text-4xl"
          style={{ fontWeight: 700 }}
        >
          Let&apos;s talk about cloud, SRE, or software roles.
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          Immediate joiner · Open to onsite, hybrid, or remote roles across
          India.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
          >
            <Mail size={16} />
            {profile.email}
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-lg border border-theme bg-surface-solid px-5 py-3 text-sm font-medium transition hover:bg-accent-soft"
          >
            {copied ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
            {copied ? 'Copied' : 'Copy email'}
          </button>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-theme bg-surface-solid px-5 py-3 text-sm font-medium transition hover:bg-accent-soft"
          >
            <GitHubIcon size={16} />
            GitHub
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-theme bg-surface-solid px-5 py-3 text-sm font-medium transition hover:bg-accent-soft"
          >
            <LinkedInIcon size={16} />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
