import { useState } from 'react'
import { profile } from '../data/profile'

type SkillId = (typeof profile.skillGroups)[number]['id']

export function Skills() {
  const [active, setActive] = useState<SkillId>(profile.skillGroups[0].id)
  const group =
    profile.skillGroups.find((g) => g.id === active) ?? profile.skillGroups[0]

  return (
    <section
      id="skills"
      className="section-pad scroll-mt-24 border-y border-theme py-20 sm:py-28"
      style={{ background: 'var(--surface)' }}
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Skills
        </p>
        <h2
          className="font-display mt-3 max-w-xl text-3xl tracking-tight sm:text-4xl"
          style={{ fontWeight: 700 }}
        >
          Stack spanning cloud platforms, GPU fleets, and software.
        </h2>

        <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
          >
            {profile.skillGroups.map((item) => {
              const selected = item.id === active
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(item.id)}
                  className={`shrink-0 rounded-lg border px-4 py-3 text-left text-sm transition lg:w-full ${
                    selected
                      ? 'border-transparent bg-accent text-ink'
                      : 'border-theme bg-surface-solid text-muted hover:text-[var(--page-fg)]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={group.label}
            className="rounded-2xl border border-theme bg-surface-solid p-6 sm:p-8"
          >
            <h3
              className="font-display text-2xl tracking-tight"
              style={{ fontWeight: 650 }}
            >
              {group.label}
            </h3>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="flex items-start gap-3 rounded-lg border border-theme px-4 py-3 text-sm leading-snug"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
