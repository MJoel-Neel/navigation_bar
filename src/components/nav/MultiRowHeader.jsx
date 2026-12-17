import { useEffect, useId, useState } from 'react'
import { Menu, Search, Tag, X } from 'lucide-react'

const links = ['Accueil', 'Boutique', 'Nouveautés', 'Promotions', 'Blog', 'Contact']
const categories = ['Électronique', 'Maison', 'Mode', 'Sport', 'Jeux', 'Livres']

export default function MultiRowHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="@container relative z-20 w-full text-card-foreground" aria-label="Header multi-rangées">
      <div className="border-b border-border bg-muted/40 text-xs">
        <div className="mx-auto flex h-8 max-w-6xl items-center justify-between px-4 text-muted-foreground">
          <span className="flex items-center gap-1.5"><Tag className="h-3 w-3 text-primary" /> Soldes d’hiver : jusqu’à −50 %</span>
          <div className="hidden items-center gap-3 @md:flex">
            <a href="#" className="hover:text-foreground">Aide</a>
            <a href="#" className="hover:text-foreground">Suivi</a>
            <a href="#" className="hover:text-foreground">FR / €</a>
          </div>
        </div>
      </div>
      <div className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <a href="#" className="shrink-0 text-lg font-bold tracking-tight">Multi<span className="text-primary">Row</span></a>
          <div className="relative hidden min-w-0 flex-1 @md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input type="search" placeholder="Rechercher..." className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-9 pr-3 text-sm outline-none focus:border-primary" />
          </div>
          <div className="ml-auto flex items-center gap-2 text-sm">
            <a href="#" className="hidden hover:text-primary @md:inline">Connexion</a>
            <a href="#" className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">Panier (3)</a>
          </div>
        </div>
      </div>
      <div className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 scrollbar-none [&::-webkit-scrollbar]:hidden">
          {categories.map((c, i) => (
            <a key={c} href="#" aria-current={i === 0 ? 'page' : undefined}
              className={`whitespace-nowrap px-3 py-2.5 text-xs font-semibold uppercase tracking-wider ${i === 0 ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
              {c}
            </a>
          ))}
        </div>
      </div>
      <div className="hidden border-b border-border bg-background/60 @lg:block">
        <div className="mx-auto flex max-w-6xl items-center gap-1 px-4">
          {links.map(l => (
            <a key={l} href="#" className="px-3 py-2 text-xs text-muted-foreground hover:text-foreground">{l}</a>
          ))}
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {[...categories, ...links].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}