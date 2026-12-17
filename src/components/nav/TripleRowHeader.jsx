import { useEffect, useId, useState } from 'react'
import { Menu, Phone, Search, Truck, X } from 'lucide-react'

const categories = ['Femme', 'Homme', 'Enfant', 'Maison', 'Beauté', 'Sport']
const links = ['Nouveautés', 'Best-sellers', 'Promotions', 'Marques']

export default function TripleRowHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="@container relative z-20 w-full text-card-foreground" aria-label="Header trois rangées">
      {/* Rangée 1 : annonce */}
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex h-8 max-w-6xl items-center justify-between gap-3 px-4 text-xs">
          <span className="flex items-center gap-1.5"><Truck className="h-3 w-3" /> Livraison offerte dès 50 €</span>
          <span className="hidden items-center gap-1.5 @md:inline-flex"><Phone className="h-3 w-3" /> 01 23 45 67 89</span>
        </div>
      </div>
      {/* Rangée 2 : marque + recherche + actions */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <a href="#" className="shrink-0 text-lg font-black tracking-tight">SHOP<span className="text-primary">.</span></a>
          <form role="search" onSubmit={e => e.preventDefault()} className="hidden min-w-0 flex-1 @md:block">
            <div className="relative mx-auto max-w-xl">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input type="search" placeholder="Rechercher un article, une marque..." className="h-10 w-full rounded-full border border-border bg-muted/50 pl-9 pr-3 text-sm outline-none focus:border-primary" />
            </div>
          </form>
          <div className="ml-auto flex items-center gap-2 text-sm">
            <a href="#" className="hidden hover:text-primary @md:inline">Compte</a>
            <a href="#" className="rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">Panier · 2</a>
          </div>
        </div>
      </div>
      {/* Rangée 3 : catégories + liens */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 scrollbar-none [&::-webkit-scrollbar]:hidden">
          {categories.map((c, i) => (
            <a key={c} href="#" aria-current={i === 0 ? 'page' : undefined}
              className={`whitespace-nowrap border-b-2 px-3 py-2.5 text-sm ${i === 0 ? 'border-primary font-medium' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>
              {c}
            </a>
          ))}
          <span className="mx-1 h-4 w-px shrink-0 bg-border" aria-hidden="true" />
          {links.map(l => (
            <a key={l} href="#" className="whitespace-nowrap px-3 py-2.5 text-xs text-muted-foreground hover:text-foreground">{l}</a>
          ))}
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="grid grid-cols-2 gap-1">
            {[...categories, ...links].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}