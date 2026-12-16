import { useEffect, useId, useState } from 'react'
import { Bell, Bookmark, HelpCircle, Menu, Plus, Search, X } from 'lucide-react'

export default function MultiActionHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête multi-actions">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Toolkit
        </a>

        <nav aria-label="Navigation principale" className="hidden @xl:flex">
          <ul className="flex items-center gap-1">
            {['Accueil', 'Projets', 'Activité', 'Équipe'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <button type="button" aria-label="Rechercher" className="hidden h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground @md:inline-flex">
            <Search className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Favoris" className="hidden h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground @md:inline-flex">
            <Bookmark className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Notifications" className="relative hidden h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground @md:inline-flex">
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-card" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Aide" className="hidden h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground @md:inline-flex">
            <HelpCircle className="h-4 w-4" />
          </button>
          <span className="mx-1 hidden h-6 w-px bg-border @md:inline-block" aria-hidden="true" />
          <button type="button" className="hidden h-9 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 @md:inline-flex">
            <Plus className="h-3.5 w-3.5" /> Créer
          </button>

          <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @xl:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @xl:hidden">
          <ul className="space-y-1">
            {['Accueil', 'Projets', 'Activité', 'Équipe'].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button type="button" className="flex items-center justify-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm"><Search className="h-3.5 w-3.5" /> Rechercher</button>
            <button type="button" className="flex items-center justify-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm"><Bookmark className="h-3.5 w-3.5" /> Favoris</button>
            <button type="button" className="flex items-center justify-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm"><Bell className="h-3.5 w-3.5" /> Notifs</button>
            <button type="button" className="flex items-center justify-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm"><HelpCircle className="h-3.5 w-3.5" /> Aide</button>
          </div>
          <button type="button" className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">
            <Plus className="h-3.5 w-3.5" /> Créer
          </button>
        </div>
      )}
    </header>
  )
}