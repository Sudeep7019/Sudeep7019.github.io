import { profile } from '../data/profile'

export function Education() {
  const { education } = profile

  return (
    <section id="education" className="section-pad scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Education
        </p>
        <h2
          className="font-display mt-3 text-3xl tracking-tight sm:text-4xl"
          style={{ fontWeight: 700 }}
        >
          Academic foundation.
        </h2>

        <div className="mt-10 max-w-2xl border-l-2 border-accent pl-6">
          <h3
            className="font-display text-xl tracking-tight sm:text-2xl"
            style={{ fontWeight: 650 }}
          >
            {education.school}
          </h3>
          <p className="mt-2 text-muted">{education.place}</p>
          <p className="mt-4 text-[15px]">{education.degree}</p>
          <p className="mt-2 font-mono text-sm text-accent">
            CGPA: {education.cgpa}
          </p>
        </div>
      </div>
    </section>
  )
}
