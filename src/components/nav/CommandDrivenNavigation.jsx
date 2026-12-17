import { useEffect, useState } from 'react'
import { Command, Menu, X } from 'lucide-react'

const suggestions = [
  { label: 'Aller à l’accueil', keys: 'G H' },
  { label: 'Aller aux projets', keys: 'G P' },
  { label: 'Ouvrir les paramètres', keys: '⌘ ,' },
  { label: 'Rechercher un membre', keys: '⌘ K' },
  { label: 'Créer un nouveau projet', keys: '⌘ N' },
  { label: 'Basculer thème sombre', keys: '⌘ ⇧ T' },
]

export default function CommandDrivenNavigation() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const filtered = suggestions.filter(s => s.label.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') setOpen(false)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen(o => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation pilotée par commandes">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> CommandDriven
        </a>
        <button type="button" onClick={() => setOpen(true)}
          className="hidden h-9 items-center gap-2 rounded-lg border border-border bg-background px-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground @md:inline-flex">
          <Command className="h-3.5 w-3.5" />
          <span>Rechercher ou exécuter…</span>
          <kbd className="ml-2 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
        </button>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} onClick={() => setOpen(o => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @md:hidden">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full z-50 mx-auto mt-2 w-full max-w-xl px-3" role="dialog" aria-label="Palette de commandes">
          <div className="overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl">
            <div className="flex items-center gap-2 border-b border-border px-3">
              <Command className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input autoFocus value={query} onChange={e => setQuery(e.target.value)}
                placeholder="Tapez une commande…" aria-label="Rechercher une commande"
                className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
              <button type="button" onClick={() => setOpen(false)} aria-label="Fermer" className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <ul className="max-h-72 overflow-y-auto p-1">
              {filtered.map(s => (
                <li key={s.label}>
                  <button type="button" onClick={() => setOpen(false)} className="flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                    <span>{s.label}</span>
                    <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">{s.keys}</kbd>
                  </button>
                </li>
              ))}
              {filtered.length === 0 && <li className="px-3 py-3 text-sm text-muted-foreground">Aucun résultat</li>}
            </ul>
          </div>
        </div>
      )}
    </header>
  )
}