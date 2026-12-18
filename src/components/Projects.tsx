import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import {
  profile,
  projectFilters,
  type Project,
  type ProjectCategory,
} from '../data/profile'
import { Reveal } from './Reveal'

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('All')
  const [selected, setSelected] = useState<Project | null>(null)

  const filtered = useMemo(() => {
    if (filter === 'All') return profile.projects
    return profile.projects.filter((p) =>
      (p.categories as readonly string[]).includes(filter),
    )
  }, [filter])

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selected])

  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-20">
      <div className="section-shell">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Projects
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Selected builds across cloud, SRE, and software.
          </h2>
        </Reveal>

        <Reveal delay={0.05} className="mt-8">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {projectFilters.map((category) => {
              const active = filter === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`relative rounded-full px-4 py-2 text-sm transition ${
                    active
                      ? 'font-semibold text-ink'
                      : 'text-muted hover:text-[var(--fg)]'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  ) : (
                    <span className="absolute inset-0 rounded-full border border-card" />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, delay: index * 0.03 }}
              >
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="group flex h-full w-full flex-col rounded-2xl border border-card bg-card p-5 text-left transition hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--accent)_35%,var(--card-border))] hover:shadow-lg sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {project.name}
                    </h3>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-card text-muted transition group-hover:bg-accent-soft group-hover:text-accent">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                  <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-card px-2 py-1 font-mono text-[10px] text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                    {project.stack.length > 4 ? (
                      <li className="px-1 font-mono text-[10px] text-muted">
                        +{project.stack.length - 4}
                      </li>
                    ) : null}
                  </ul>
                  {'repo' in project && project.repo ? (
                    <span className="mt-4 inline-flex items-center gap-1 text-xs text-accent">
                      GitHub available
                      <ExternalLink size={12} />
                    </span>
                  ) : null}
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              aria-label="Close project details"
              onClick={() => setSelected(null)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ type: 'spring', stiffness: 340, damping: 30 }}
              className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-card bg-card p-6 shadow-2xl sm:rounded-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    {selected.categories.join(' · ')}
                  </p>
                  <h3
                    id="project-dialog-title"
                    className="mt-2 text-2xl font-bold tracking-tight"
                  >
                    {selected.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-card"
                >
                  <X size={16} />
                </button>
              </div>

              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                {selected.description}
              </p>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Highlights
                </p>
                <ul className="mt-3 space-y-2">
                  {selected.highlights.map((item) => (
                    <li
                      key={item}
                      className="relative pl-4 text-sm text-muted before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--accent)] before:content-['']"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Stack
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-card px-2.5 py-1.5 font-mono text-[11px]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {'repo' in selected && selected.repo ? (
                <a
                  href={selected.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-ink transition hover:brightness-110"
                >
                  View on GitHub
                  <ExternalLink size={14} />
                </a>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
