import { useEffect, useId, useState } from 'react'
import { ArrowRight, Menu, Sparkles, X } from 'lucide-react'

export default function CtaHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-linear-to-r from-card via-background to-card text-card-foreground" aria-label="En-tête avec appel à l’action">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Boost
        </a>

        <span className="hidden items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary @md:inline-flex">
          <Sparkles className="h-3 w-3" /> Offre lancement
        </span>

        <nav aria-label="Navigation principale" className="hidden @xl:flex">
          <ul className="flex items-center gap-1">
            {['Produit', 'Clients', 'Tarifs'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a href="#" className="hidden rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 @md:inline-flex">
            Essayer gratuitement
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </a>

          <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @xl:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @xl:hidden">
          <ul className="space-y-1">
            {['Produit', 'Clients', 'Tarifs'].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
          <a href="#" onClick={() => setOpen(false)} className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">
            Essayer gratuitement <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </header>
  )
}