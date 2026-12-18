import { profile } from '../data/profile'

export function Experience() {
  return (
    <section
      id="experience"
      className="section-pad scroll-mt-24 border-y border-theme py-20 sm:py-28"
      style={{ background: 'var(--surface)' }}
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Experience
        </p>
        <h2
          className="font-display mt-3 max-w-xl text-3xl tracking-tight sm:text-4xl"
          style={{ fontWeight: 700 }}
        >
          Hands-on cloud engineering and infrastructure operations.
        </h2>

        <ol className="mt-14 space-y-12">
          {profile.experience.map((job, index) => (
            <li
              key={`${job.title}-${job.period}`}
              className="grid gap-6 border-l-2 border-theme pl-6 sm:grid-cols-[220px_1fr] sm:gap-10 sm:border-l-0 sm:pl-0"
            >
              <div className="sm:border-r sm:border-theme sm:pr-8">
                <p className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <p className="mt-2 text-sm font-medium">{job.period}</p>
                <p className="mt-1 text-sm text-muted">{job.location}</p>
              </div>

              <div>
                <h3
                  className="font-display text-xl tracking-tight sm:text-2xl"
                  style={{ fontWeight: 650 }}
                >
                  {job.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{job.company}</p>
                <ul className="mt-5 space-y-3">
                  {job.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="relative pl-4 text-[15px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-accent before:content-['']"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
