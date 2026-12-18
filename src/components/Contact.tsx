import { Copy, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './icons'
import { Reveal } from './Reveal'

type ContactProps = {
  onCopyEmail: () => void
}

export function Contact({ onCopyEmail }: ContactProps) {
  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:pb-10 sm:pt-20">
      <div className="section-shell">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-3xl border border-card p-8 sm:p-10"
            style={{
              background:
                'linear-gradient(135deg, color-mix(in oklab, var(--accent) 12%, var(--card)), var(--card) 45%, color-mix(in oklab, var(--accent-2) 10%, var(--card)))',
            }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Contact
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
              Open to Cloud, SRE, and software roles across India.
            </h2>
            <p className="mt-4 max-w-xl text-muted">
              Immediate joiner · Onsite, hybrid, or remote.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
              >
                <Copy size={15} />
                Copy Email
              </button>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-card bg-card px-5 py-3 text-sm font-medium transition hover:bg-accent-soft"
              >
                <Mail size={15} />
                Email Me
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-card bg-card px-5 py-3 text-sm font-medium transition hover:bg-accent-soft"
              >
                <GitHubIcon size={15} />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-card bg-card px-5 py-3 text-sm font-medium transition hover:bg-accent-soft"
              >
                <LinkedInIcon size={15} />
                LinkedIn
              </a>
            </div>
          </div>
        </Reveal>

        <footer className="mt-10 flex flex-col gap-2 border-t border-card py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="text-sm text-muted">
            Associate Cloud Engineer · {profile.location}
          </p>
        </footer>
      </div>
    </section>
  )
}
