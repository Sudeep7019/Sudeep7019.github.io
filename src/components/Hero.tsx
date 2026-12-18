import { ArrowRight, Copy } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './icons'

type HeroProps = {
  onCopyEmail: () => void
}

export function Hero({ onCopyEmail }: HeroProps) {
  return (
    <section id="top" className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pb-24">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-card bg-card px-3 py-1.5 font-mono text-[11px] text-[var(--emerald)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-[var(--emerald)] opacity-50" />
              <span className="relative h-2 w-2 rounded-full bg-[var(--emerald)]" />
            </span>
            {profile.badge}
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>

          <p className="mt-4 text-lg font-medium text-accent sm:text-xl">
            {profile.role}
          </p>

          <div className="mt-5 max-w-xl space-y-3 text-base leading-relaxed text-muted sm:text-lg">
            {profile.bio.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
            >
              View Projects
              <ArrowRight size={15} />
            </a>
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-card bg-card px-5 py-3 text-sm font-medium transition hover:bg-accent-soft"
            >
              <Copy size={15} />
              Copy Email
            </button>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-card bg-card transition hover:bg-accent-soft"
              aria-label="GitHub"
            >
              <GitHubIcon size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-card bg-card transition hover:bg-accent-soft"
              aria-label="LinkedIn"
            >
              <LinkedInIcon size={16} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-card bg-card p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                production.stack
              </p>
              <span className="rounded-full border border-card bg-accent-soft px-2.5 py-1 font-mono text-[10px] text-accent">
                VERIFIED
              </span>
            </div>
            <ul className="space-y-3">
              {profile.stackCard.map((row) => (
                <li
                  key={row.label}
                  className="rounded-xl border border-card bg-[var(--bg)]/50 px-3.5 py-3"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    {row.label}
                  </p>
                  <p className="mt-1 font-mono text-[12px] leading-relaxed text-muted sm:text-[13px]">
                    {row.value}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
