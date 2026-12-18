import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { profile } from '../data/profile'

type SkillId = (typeof profile.skillGroups)[number]['id']

export function SkillsApp() {
  const [active, setActive] = useState<SkillId>(profile.skillGroups[0].id)
  const group =
    profile.skillGroups.find((g) => g.id === active) ?? profile.skillGroups[0]

  return (
    <div className="flex h-full min-h-[380px] flex-col gap-4 p-4 sm:flex-row sm:p-5">
      <div
        role="tablist"
        className="flex shrink-0 gap-2 overflow-x-auto sm:w-48 sm:flex-col sm:overflow-visible"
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
              className={`relative shrink-0 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                selected ? 'text-obsidian' : 'text-muted hover:bg-accent-soft'
              }`}
            >
              {selected ? (
                <motion.span
                  layoutId="skill-tab"
                  className="absolute inset-0 rounded-xl bg-[var(--accent)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              ) : null}
              <span className="relative z-10">{item.label}</span>
            </button>
          )
        })}
      </div>

      <div className="min-w-0 flex-1 rounded-2xl border border-theme bg-panel/40 p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <h3
              className="font-display text-xl tracking-tight"
              style={{ fontWeight: 650 }}
            >
              {group.label}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-xl border border-theme bg-panel-solid px-3 py-2 text-sm"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
