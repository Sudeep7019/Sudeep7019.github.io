import { ArrowDownRight, MapPin } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './icons'

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden pt-16"
      aria-label="Introduction"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 60% 45% at 70% 20%, var(--hero-glow), transparent 60%),
            radial-gradient(ellipse 50% 40% at 15% 80%, rgba(91, 107, 134, 0.18), transparent 55%),
            linear-gradient(165deg, var(--page-bg) 0%, var(--surface-solid) 100%)
          `,
        }}
      />
      <div className="hero-grid pointer-events-none absolute inset-0" />

      <div className="section-pad relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:py-20">
        <div className="relative z-10">
          <p className="animate-rise font-mono text-xs uppercase tracking-[0.22em] text-accent">
            Cloud · SRE · DevOps · Software
          </p>

          <h1
            className="animate-rise-delay-1 font-display mt-4 text-[clamp(2.75rem,8vw,5.25rem)] leading-[0.95] tracking-tight"
            style={{ fontWeight: 800 }}
          >
            {profile.name}
          </h1>

          <p className="animate-rise-delay-2 mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            Cloud and systems engineer supporting production OpenStack and GPU
            infrastructure — building reliable ops tooling and full-stack
            software from Bengaluru.
          </p>

          <div className="animate-rise-delay-3 mt-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-md border border-theme bg-accent-soft px-3 py-1.5 font-mono text-xs font-medium text-accent">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-accent" />
              {profile.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin size={14} className="text-accent" />
              {profile.location}
            </span>
          </div>

          <div className="animate-rise-delay-3 mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
            >
              Get in touch
              <ArrowDownRight size={16} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-theme bg-surface px-4 py-3 text-sm font-medium transition hover:bg-accent-soft"
            >
              <GitHubIcon size={16} />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-theme bg-surface px-4 py-3 text-sm font-medium transition hover:bg-accent-soft"
            >
              <LinkedInIcon size={16} />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="relative z-10 hidden lg:block">
          <TopologyVisual />
        </div>
      </div>
    </section>
  )
}

function TopologyVisual() {
  return (
    <div className="animate-drift relative mx-auto aspect-square w-full max-w-md">
      <div
        className="absolute inset-6 rounded-[2rem] border border-theme"
        style={{
          background:
            'linear-gradient(145deg, var(--surface-solid), transparent)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)',
        }}
      />
      <svg
        viewBox="0 0 320 320"
        className="relative h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nodeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <path
          className="topology-path"
          d="M60 220 C90 160, 110 140, 160 120 C210 100, 240 90, 270 70"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.25"
          opacity="0.55"
        />
        <path
          className="topology-path"
          style={{ animationDelay: '0.35s' }}
          d="M48 90 C100 110, 130 150, 160 180 C200 220, 230 240, 275 250"
          fill="none"
          stroke="var(--muted)"
          strokeWidth="1"
          opacity="0.35"
        />
        <path
          className="topology-path"
          style={{ animationDelay: '0.7s' }}
          d="M70 260 C120 240, 150 200, 180 160 C210 120, 230 100, 255 95"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1"
          opacity="0.35"
        />

        {[
          [60, 220],
          [160, 120],
          [270, 70],
          [48, 90],
          [160, 180],
          [275, 250],
          [180, 160],
          [255, 95],
        ].map(([x, y], i) => (
          <g key={`${x}-${y}`}>
            <circle
              cx={x}
              cy={y}
              r={i % 3 === 0 ? 7 : 4.5}
              fill="url(#nodeGlow)"
              opacity={0.9}
            />
            <circle
              cx={x}
              cy={y}
              r={i % 3 === 0 ? 14 : 9}
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.25"
            />
          </g>
        ))}

        <text
          x="48"
          y="48"
          fill="var(--muted)"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          letterSpacing="1.5"
        >
          CONTROL PLANE
        </text>
        <text
          x="48"
          y="292"
          fill="var(--accent)"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="10"
          letterSpacing="1.2"
        >
          OPENSTACK · K8S · GPU
        </text>
      </svg>
    </div>
  )
}
