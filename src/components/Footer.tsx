import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="section-pad border-t border-theme py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="text-sm text-muted">
          Cloud · SRE · DevOps · Software Engineer · {profile.location}
        </p>
      </div>
    </footer>
  )
}
