import { useEffect, useId, useState } from 'react'
import { Menu, Plus, Share2, Wifi, X } from 'lucide-react'

const collaborators = [
  { id: 1, name: 'Sarah Klein', initials: 'SK', tone: 'bg-primary text-primary-foreground', online: true },
  { id: 2, name: 'Marc Dubois', initials: 'MD', tone: 'bg-accent text-accent-foreground', online: true },
  { id: 3, name: 'Léa Martin', initials: 'LM', tone: 'bg-muted text-foreground', online: true },
  { id: 4, name: 'Paul R.', initials: 'PR', tone: 'bg-muted text-foreground', online: false },
]

export default function CollaborationHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const online = collaborators.filter(c => c.online)

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête de collaboration">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Collab
        </a>

        <span className="hidden items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 @md:inline-flex">
          <Wifi className="h-3 w-3" /> {online.length} en ligne
        </span>

        <nav aria-label="Navigation principale" className="hidden @xl:flex">
          <ul className="flex items-center gap-1">
            {['Document', 'Commentaires', 'Historique'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center @md:flex">
            {online.slice(0, 3).map((c, i) => (
              <span key={c.id} title={c.name} className={`-ml-2 first:ml-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-card text-[11px] font-semibold ${c.tone}`} style={{ zIndex: 3 - i }}>
                {c.initials}
              </span>
            ))}
            {online.length > 3 && (
              <span className="-ml-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-muted text-[11px] font-semibold text-muted-foreground">
                +{online.length - 3}
              </span>
            )}
          </div>

          <button type="button" aria-label="Inviter un collaborateur" className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            <Plus className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Inviter</span>
          </button>

          <button type="button" aria-label="Partager" className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted">
            <Share2 className="h-4 w-4" />
          </button>

          <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @xl:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @xl:hidden">
          <ul className="space-y-1">
            {['Document', 'Commentaires', 'Historique'].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}