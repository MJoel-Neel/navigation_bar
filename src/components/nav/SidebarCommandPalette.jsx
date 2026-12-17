import { useEffect, useState } from 'react'
import { Command, FolderKanban, Home, Search, Settings, Users } from 'lucide-react'

const sidebar = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]
const commands = ['Aller à Accueil', 'Aller à Projets', 'Créer un projet', 'Inviter un membre', 'Ouvrir les paramètres']

export default function SidebarCommandPalette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const filtered = commands.filter(c => c.toLowerCase().includes(q.toLowerCase()))
  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') setOpen(false)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(o => !o) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <div className="@container relative flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-52 shrink-0 flex-col border-r border-border bg-card @md:flex">
        <div className="flex h-14 items-center gap-2 border-b border-border px-4 text-sm font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> App
        </div>
        <ul className="space-y-1 p-2">
          {sidebar.map((it, i) => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button type="button" aria-current={i === 0 ? 'page' : undefined}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm ${i === 0 ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                  <Icon className="h-4 w-4" /> {it.label}
                </button>
              </li>
            )
          })}
        </ul>
        <div className="mt-auto border-t border-border p-3">
          <button type="button" onClick={() => setOpen(true)}
            className="flex w-full items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs text-muted-foreground hover:bg-muted">
            <span className="flex items-center gap-1.5"><Search className="h-3.5 w-3.5" /> Commandes</span>
            <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
          </button>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col p-4">
        <div className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          Appuyez sur <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-xs">⌘ K</kbd> pour ouvrir la palette de commandes.
        </div>
      </div>
      {open && (
        <div className="absolute inset-0 z-50 flex items-start justify-center bg-background/80 p-4 pt-16 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-2 border-b border-border px-3">
              <Command className="h-4 w-4 text-muted-foreground" />
              <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Tapez une commande..."
                className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
            </div>
            <ul className="max-h-72 overflow-y-auto p-1">
              {filtered.map(c => (
                <li key={c}>
                  <button type="button" onClick={() => setOpen(false)} className="block w-full rounded-md px-3 py-2 text-left text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{c}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}