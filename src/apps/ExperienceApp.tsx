import { profile } from '../data/profile'

export function ExperienceApp() {
  const job = profile.experience

  return (
    <div className="space-y-5 p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2
            className="font-display text-2xl tracking-tight"
            style={{ fontWeight: 700 }}
          >
            {job.title}
          </h2>
          <p className="mt-1 text-sm text-muted">{job.company}</p>
        </div>
        <div className="text-sm text-muted sm:text-right">
          <p className="font-mono text-accent">{job.period}</p>
          <p className="mt-1">{job.location}</p>
        </div>
      </div>

      <ul className="flex flex-wrap gap-2">
        {job.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-theme bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent"
          >
            {tag}
          </li>
        ))}
      </ul>

      <ul className="space-y-3">
        {job.bullets.map((bullet) => (
          <li
            key={bullet}
            className="relative rounded-xl border border-theme bg-panel/50 px-4 py-3 pl-5 text-[14px] leading-relaxed text-muted before:absolute before:left-2.5 before:top-[1.1em] before:h-1 before:w-1 before:rounded-full before:bg-accent before:content-['']"
          >
            {bullet}
          </li>
        ))}
      </ul>
    </div>
  )
}
