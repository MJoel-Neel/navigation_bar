import { useEffect, useId, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'

const links = ['Produit', 'Solutions', 'Clients', 'Tarifs', 'Docs']

export default function HeroHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="@container relative z-20 w-full overflow-hidden bg-linear-to-br from-primary/15 via-background to-accent/15 text-foreground" aria-label="Header avec hero intégré">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between gap-3">
          <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
            <span className="h-7 w-7 rounded-lg bg-primary text-xs font-bold text-primary-foreground flex items-center justify-center">H</span>
            HeroHeader
          </a>
          <ul className="hidden items-center gap-1 @lg:flex">
            {links.map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href="#" className="hidden rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground @md:inline-flex">Essayer</a>
            <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div className="pb-8 pt-4 text-center">
          <h1 className="mx-auto max-w-2xl text-2xl font-bold tracking-tight @md:text-4xl">
            Le header qui intègre votre hero
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            Navigation compacte en haut, promesse forte et CTA directement intégrés dans l’en-tête.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <a href="#" className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
              Commencer <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a href="#" className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-muted">Voir la démo</a>
          </div>
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-16 z-40 max-h-[70vh] overflow-y-auto border-y border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm hover:bg-muted">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}