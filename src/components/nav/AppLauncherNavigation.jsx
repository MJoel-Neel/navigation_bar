import { useEffect, useRef, useState } from 'react'
import { Calendar, FileText, FolderKanban, Grid3x3, Mail, MessageSquare, Settings, Users, X } from 'lucide-react'

const apps = [
  { label: 'Mail', icon: Mail, tone: 'bg-blue-500/15 text-blue-600 dark:text-blue-400' },
  { label: 'Calendrier', icon: Calendar, tone: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' },
  { label: 'Docs', icon: FileText, tone: 'bg-amber-500/15 text-amber-600 dark:text-amber-400' },
  { label: 'Projets', icon: FolderKanban, tone: 'bg-primary/15 text-primary' },
  { label: 'Chat', icon: MessageSquare, tone: 'bg-purple-500/15 text-purple-600 dark:text-purple-400' },
  { label: 'Équipe', icon: Users, tone: 'bg-pink-500/15 text-pink-600 dark:text-pink-400' },
  { label: 'Paramètres', icon: Settings, tone: 'bg-muted text-foreground' },
]

export default function AppLauncherNavigation() {
  const [open, setOpen] = useState(false)
  const headerRef = useRef(null)
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setOpen(false) }
    function onClick(e) { if (headerRef.current && !headerRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  return (
    <header ref={headerRef} className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête avec lanceur d’apps">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Launcher
        </a>
        <button type="button" aria-haspopup="menu" aria-expanded={open} aria-label="Lancer une application" onClick={() => setOpen(o => !o)}
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground">
          <Grid3x3 className="h-4 w-4" />
        </button>
      </div>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="absolute right-4 top-full z-40 mt-1 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-popover p-3 text-popover-foreground shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold">Applications</span>
              <button type="button" aria-label="Fermer" onClick={() => setOpen(false)} className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <ul className="grid grid-cols-3 gap-2">
              {apps.map(a => {
                const Icon = a.icon
                return (
                  <li key={a.label}>
                    <button type="button" onClick={() => setOpen(false)}
                      className="flex w-full flex-col items-center gap-1.5 rounded-lg p-2 text-xs text-muted-foreground hover:bg-muted hover:text-foreground">
                      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${a.tone}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      {a.label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </>
      )}
    </header>
  )
}