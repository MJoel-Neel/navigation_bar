import { useEffect, useId, useState } from 'react'
import { Command, Menu, Search, X } from 'lucide-react'

const suggestions = [
  { label: 'Aller à Accueil', shortcut: 'G H' },
  { label: 'Aller à Projets', shortcut: 'G P' },
  { label: 'Créer un projet', shortcut: '⌘ N' },
  { label: 'Ouvrir les paramètres', shortcut: '⌘ ,' },
  { label: 'Rechercher un membre', shortcut: '⌘ K' },
]

export default function CommandCenterHeader() {
  const [open, setOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') { setOpen(false); setPaletteOpen(false) }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen(p => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête avec centre de commandes">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Cmd
        </a>

        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            {['Tableau de bord', 'Projets', 'Équipe'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          <button type="button" onClick={() => setPaletteOpen(true)} aria-label="Ouvrir la palette de commandes" className="hidden h-9 items-center gap-2 rounded-lg border border-border bg-background px-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground @md:inline-flex">
            <Search className="h-3.5 w-3.5" />
            <span>Rechercher ou aller à…</span>
            <kbd className="ml-2 hidden items-center gap-0.5 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground @lg:inline-flex">
              <Command className="h-2.5 w-2.5" /> K
            </kbd>
          </button>

          <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <button type="button" onClick={() => { setOpen(false); setPaletteOpen(true) }} className="mb-2 flex w-full items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm text-muted-foreground">
            <Search className="h-3.5 w-3.5" /> Rechercher ou aller à…
          </button>
          <ul className="space-y-1">
            {['Tableau de bord', 'Projets', 'Équipe'].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}

      {paletteOpen && (
        <div className="absolute inset-x-0 top-full z-50 mx-auto mt-2 w-full max-w-lg px-3" role="dialog" aria-label="Palette de commandes">
          <div className="overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl">
            <div className="flex items-center gap-2 border-b border-border px-3">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input autoFocus type="text" placeholder="Tapez une commande ou une page…" aria-label="Rechercher une commande" className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
              <button type="button" onClick={() => setPaletteOpen(false)} aria-label="Fermer" className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <ul className="max-h-72 overflow-y-auto p-1">
              {suggestions.map(s => (
                <li key={s.label}>
                  <button type="button" onClick={() => setPaletteOpen(false)} className="flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                    <span>{s.label}</span>
                    <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">{s.shortcut}</kbd>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  )
}