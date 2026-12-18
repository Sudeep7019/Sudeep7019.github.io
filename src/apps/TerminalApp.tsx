import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { useWindowManager } from '../os/WindowManager'

type Line = { type: 'in' | 'out' | 'sys'; text: string }

function neofetch(): string[] {
  return [
    `${profile.name}@${profile.osName}`,
    '---------------------------',
    `Role:       ${profile.headline}`,
    `Location:   ${profile.location}`,
    `Status:     ${profile.badge}`,
    `Company:    ${profile.experience.company}`,
    `Tenure:     ${profile.experience.period}`,
    `Education:  ${profile.education.school}`,
    `Degree:     ${profile.education.degree}`,
    `CGPA:       ${profile.education.cgpa}`,
    `Stack:      OpenStack · H100 HGX · K8s · Docker · Ceph`,
    `Email:      ${profile.email}`,
    `GitHub:     ${profile.github}`,
    '',
    'Type `help` for available commands.',
  ]
}

export function TerminalApp() {
  const { openApp, copyEmail } = useWindowManager()
  const [lines, setLines] = useState<Line[]>(() =>
    neofetch().map((text) => ({ type: 'sys', text })),
  )
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'nearest' })
  }, [lines])

  const push = (next: Line[]) => setLines((prev) => [...prev, ...next])

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    const echo: Line = { type: 'in', text: `guest@sudeep-os ~ % ${raw}` }
    if (!cmd) {
      push([echo])
      return
    }

    if (cmd === 'help') {
      push([
        echo,
        {
          type: 'out',
          text: 'Commands: help, whoami, neofetch, experience, projects, skills, education, contact, clear, open <app>, copy email',
        },
      ])
      return
    }

    if (cmd === 'clear') {
      setLines([])
      return
    }

    if (cmd === 'whoami' || cmd === 'neofetch') {
      push([echo, ...neofetch().map((text) => ({ type: 'out' as const, text }))])
      return
    }

    if (cmd === 'experience') {
      push([
        echo,
        {
          type: 'out',
          text: `${profile.experience.title} @ ${profile.experience.company}`,
        },
        {
          type: 'out',
          text: `${profile.experience.period} · ${profile.experience.location}`,
        },
        ...profile.experience.bullets.map((b) => ({
          type: 'out' as const,
          text: `• ${b}`,
        })),
      ])
      return
    }

    if (cmd === 'projects') {
      push([
        echo,
        ...profile.projects.map((p) => ({
          type: 'out' as const,
          text: `• ${p.name} — ${p.stack.slice(0, 3).join(', ')}`,
        })),
      ])
      return
    }

    if (cmd === 'skills') {
      push([
        echo,
        ...profile.skillGroups.map((g) => ({
          type: 'out' as const,
          text: `${g.label}: ${g.items.join(', ')}`,
        })),
      ])
      return
    }

    if (cmd === 'education') {
      push([
        echo,
        {
          type: 'out',
          text: `${profile.education.school} — ${profile.education.degree}`,
        },
        {
          type: 'out',
          text: `${profile.education.place} · CGPA ${profile.education.cgpa}`,
        },
      ])
      return
    }

    if (cmd === 'contact' || cmd === 'copy email') {
      void copyEmail()
      push([
        echo,
        { type: 'out', text: `Email: ${profile.email}` },
        { type: 'out', text: `GitHub: ${profile.github}` },
        { type: 'out', text: `LinkedIn: ${profile.linkedin}` },
        ...(cmd === 'copy email'
          ? [{ type: 'out' as const, text: 'Copied email to clipboard.' }]
          : []),
      ])
      return
    }

    if (cmd.startsWith('open ')) {
      const target = cmd.slice(5).trim()
      const map: Record<string, 'about' | 'experience' | 'projects' | 'skills' | 'terminal' | 'contact'> = {
        about: 'about',
        experience: 'experience',
        projects: 'projects',
        skills: 'skills',
        terminal: 'terminal',
        contact: 'contact',
        me: 'about',
      }
      const app = map[target]
      if (app) {
        openApp(app)
        push([echo, { type: 'out', text: `Opening ${app}…` }])
      } else {
        push([
          echo,
          {
            type: 'out',
            text: `Unknown app. Try: open about | experience | projects | skills | contact`,
          },
        ])
      }
      return
    }

    push([
      echo,
      {
        type: 'out',
        text: `Command not found: ${raw}. Type \`help\` for a list of commands.`,
      },
    ])
  }

  return (
    <div
      className="flex h-full min-h-[360px] flex-col font-mono text-[12px] sm:text-[13px]"
      style={{ background: 'var(--term-bg)', color: '#e4e4e7' }}
      onClick={() => inputRef.current?.focus()}
    >
      <div className="no-scrollbar flex-1 space-y-1 overflow-auto p-4">
        {lines.map((line, i) => (
          <pre
            key={`${i}-${line.text.slice(0, 24)}`}
            className={`whitespace-pre-wrap break-words ${
              line.type === 'in'
                ? 'text-cyan-300'
                : line.type === 'sys'
                  ? 'text-zinc-300'
                  : 'text-zinc-400'
            }`}
          >
            {line.text}
          </pre>
        ))}
        <div ref={bottomRef} />
      </div>
      <form
        className="flex items-center gap-2 border-t border-white/10 px-4 py-3"
        onSubmit={(e) => {
          e.preventDefault()
          run(input)
          setInput('')
        }}
      >
        <span className="text-emerald-400">guest@sudeep-os</span>
        <span className="text-zinc-500">~ %</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="min-w-0 flex-1 bg-transparent outline-none"
          aria-label="Terminal input"
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </div>
  )
}
