import { profile } from '../data/profile'
import { Reveal } from './Reveal'

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-20">
      <div className="section-shell">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Skills
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Verified technical stack.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skillGroups.map((group, index) => (
            <Reveal
              key={group.id}
              delay={index * 0.04}
              className="rounded-2xl border border-card bg-card p-5 sm:p-6"
            >
              <h3 className="text-base font-semibold tracking-tight">
                {group.label}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-card px-2.5 py-1.5 text-xs text-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
