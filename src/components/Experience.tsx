import { profile } from '../data/profile'
import { Reveal } from './Reveal'

export function Experience() {
  const job = profile.experience

  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-20">
      <div className="section-shell">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Experience
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Production cloud engineering.
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <article className="rounded-2xl border border-card bg-card p-6 sm:p-8">
            <div className="flex flex-col gap-4 border-b border-card pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-2xl font-bold tracking-tight">{job.title}</h3>
                <p className="mt-1 text-sm text-muted">{job.company}</p>
              </div>
              <div className="text-sm text-muted sm:text-right">
                <p className="font-mono text-accent">{job.period}</p>
                <p className="mt-1">{job.location}</p>
              </div>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-card bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <ul className="mt-6 space-y-3">
              {job.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="relative pl-4 text-[15px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.65em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--accent)] before:content-['']"
                >
                  {bullet}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
