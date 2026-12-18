import { profile } from '../data/profile'

export function About() {
  return (
    <section id="about" className="section-pad scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            About
          </p>
          <h2
            className="font-display mt-3 text-3xl tracking-tight sm:text-4xl"
            style={{ fontWeight: 700 }}
          >
            Production cloud ops with a builder&apos;s instinct.
          </h2>
        </div>

        <div className="space-y-8">
          <p className="text-lg leading-relaxed text-muted">{profile.summary}</p>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Target roles
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.targetRoles.map((role) => (
                <li
                  key={role}
                  className="rounded-md border border-theme bg-surface px-3 py-1.5 text-sm"
                >
                  {role}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-sm text-muted">{profile.availability}</p>
        </div>
      </div>
    </section>
  )
}
