import { Cloud, GraduationCap, Server } from 'lucide-react'
import { profile } from '../data/profile'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-20">
      <div className="section-shell">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">About</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Cloud engineering with production depth.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Reveal className="rounded-2xl border border-card bg-card p-6">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Cloud size={18} />
            </div>
            <h3 className="text-lg font-semibold tracking-tight">
              {profile.focus[0].title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {profile.focus[0].detail}
            </p>
          </Reveal>

          <Reveal delay={0.06} className="rounded-2xl border border-card bg-card p-6">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Server size={18} />
            </div>
            <h3 className="text-lg font-semibold tracking-tight">
              {profile.focus[1].title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {profile.focus[1].detail}
            </p>
          </Reveal>

          <Reveal delay={0.12} className="rounded-2xl border border-card bg-card p-6">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <GraduationCap size={18} />
            </div>
            <h3 className="text-lg font-semibold tracking-tight">Education & Roles</h3>
            <p className="mt-3 text-sm font-medium">{profile.education.school}</p>
            <p className="mt-1 text-sm text-muted">
              {profile.education.degree} · {profile.education.place}
            </p>
            <p className="mt-2 font-mono text-sm text-accent">
              CGPA {profile.education.cgpa}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.targetRoles.map((role) => (
                <li
                  key={role}
                  className="rounded-full border border-card px-2.5 py-1 text-[11px] text-muted"
                >
                  {role}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
