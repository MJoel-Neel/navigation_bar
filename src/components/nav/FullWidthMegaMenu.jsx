import { useEffect, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

const sections = [
  { title: 'Produit', items: ['Vue d’ensemble', 'Fonctionnalités', 'Intégrations'] },
  { title: 'Solutions', items: ['Pour les startups', 'Pour les entreprises', 'Pour les agences'] },
  { title: 'Ressources', items: ['Documentation', 'Guides', 'Blog'] },
  { title: 'Entreprise', items: ['À propos', 'Carrières', 'Contact'] },
]

export default function FullWidthMegaMenu() {
  const [open, setOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && (setOpen(false), setMobileOpen(false))
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Mega menu pleine largeur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-6">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> MegaFull
        </a>
        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            <li>
              <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)}
                className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                Produit <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </li>
            <li><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Tarifs</a></li>
            <li><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Docs</a></li>
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href="#" className="hidden rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground @md:inline-flex">Essayer</a>
          <button type="button" aria-label={mobileOpen ? 'Fermer' : 'Ouvrir'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full z-40 hidden w-full border-b border-border bg-popover text-popover-foreground shadow-2xl @lg:block">
          <div className="mx-auto flex max-w-7xl gap-16 px-6 py-8">
            {sections.map(s => (
              <div key={s.title} className="flex-1">
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">{s.title}</div>
                <ul className="space-y-1">
                  {s.items.map(i => (
                    <li key={i}><a href="#" onClick={() => setOpen(false)} className="block py-1.5 text-sm text-muted-foreground hover:text-foreground">{i}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          {sections.map(s => (
            <div key={s.title} className="py-1">
              <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{s.title}</div>
              <ul className="space-y-0.5">
                {s.items.map(i => (
                  <li key={i}><a href="#" onClick={() => setMobileOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{i}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </header>
  )
}