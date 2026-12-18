import { ExternalLink } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  profile,
  projectFilters,
  type ProjectCategory,
} from '../data/profile'

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('All')

  const filtered = useMemo(() => {
    if (filter === 'All') return profile.projects
    return profile.projects.filter((p) =>
      (p.categories as readonly string[]).includes(filter),
    )
  }, [filter])

  return (
    <section id="projects" className="section-pad scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Projects
            </p>
            <h2
              className="font-display mt-3 max-w-lg text-3xl tracking-tight sm:text-4xl"
              style={{ fontWeight: 700 }}
            >
              Tools and systems built across cloud, SRE, and UI.
            </h2>
          </div>
        </div>

        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectFilters.map((category) => {
            const active = filter === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(category)}
                className={`rounded-md border px-3 py-2 font-mono text-xs transition ${
                  active
                    ? 'border-transparent bg-accent text-ink'
                    : 'border-theme bg-surface text-muted hover:text-[var(--page-fg)]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <ul className="mt-10 divide-y divide-[var(--border)] border-y border-theme">
          {filtered.map((project) => (
            <li
              key={project.name}
              className="grid gap-4 py-8 transition-colors sm:grid-cols-[1fr_auto] sm:items-start sm:gap-8"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3
                    className="font-display text-xl tracking-tight sm:text-2xl"
                    style={{ fontWeight: 650 }}
                  >
                    {project.name}
                  </h3>
                  {'repo' in project && project.repo ? (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-accent transition hover:underline"
                    >
                      Repo
                      <ExternalLink size={13} />
                    </a>
                  ) : null}
                </div>
                <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">
                  {project.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-theme px-2 py-1 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="flex flex-wrap gap-2 sm:justify-end">
                {project.categories.map((cat) => (
                  <li
                    key={cat}
                    className="rounded-md bg-accent-soft px-2.5 py-1 font-mono text-[11px] text-accent"
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        {filtered.length === 0 && (
          <p className="mt-8 text-sm text-muted">No projects in this category.</p>
        )}
      </div>
    </section>
  )
}
