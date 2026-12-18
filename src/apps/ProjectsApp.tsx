import { ExternalLink } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  profile,
  projectFilters,
  type Project,
  type ProjectCategory,
} from '../data/profile'

export function ProjectsApp() {
  const [filter, setFilter] = useState<ProjectCategory>('All')
  const [selected, setSelected] = useState<Project | null>(null)

  const filtered = useMemo(() => {
    if (filter === 'All') return profile.projects
    return profile.projects.filter((p) =>
      (p.categories as readonly string[]).includes(filter),
    )
  }, [filter])

  return (
    <div className="flex h-full min-h-[420px] flex-col md:flex-row">
      <div className="flex-1 border-b border-theme p-4 md:border-b-0 md:border-r md:p-5">
        <div className="flex flex-wrap gap-2">
          {projectFilters.map((category) => {
            const active = filter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`rounded-full px-3 py-1.5 text-xs transition ${
                  active
                    ? 'bg-[var(--accent)] font-semibold text-obsidian'
                    : 'border border-theme text-muted hover:bg-accent-soft'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {filtered.map((project) => (
            <li key={project.id}>
              <button
                type="button"
                onClick={() => setSelected(project)}
                className={`w-full rounded-2xl border p-4 text-left transition ${
                  selected?.id === project.id
                    ? 'border-transparent bg-accent-soft'
                    : 'border-theme hover:bg-accent-soft/50'
                }`}
              >
                <p className="font-medium">{project.name}</p>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                  {project.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-theme px-1.5 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="w-full p-4 md:w-[280px] md:p-5 lg:w-[320px]">
        {selected ? (
          <div className="space-y-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                {selected.categories.join(' · ')}
              </p>
              <h3
                className="font-display mt-1 text-xl tracking-tight"
                style={{ fontWeight: 700 }}
              >
                {selected.name}
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              {selected.description}
            </p>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Highlights
              </p>
              <ul className="mt-2 space-y-1.5">
                {selected.highlights.map((item) => (
                  <li key={item} className="text-sm text-muted">
                    · {item}
                  </li>
                ))}
              </ul>
            </div>
            {'repo' in selected && selected.repo ? (
              <a
                href={selected.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-obsidian"
              >
                GitHub
                <ExternalLink size={13} />
              </a>
            ) : null}
          </div>
        ) : (
          <p className="text-sm text-muted">
            Select a project to view architecture highlights.
          </p>
        )}
      </div>
    </div>
  )
}
