import { useEffect, useId, useState } from 'react'
import { ChevronDown, Heart, Menu, Search, ShoppingCart, User, X } from 'lucide-react'

const categories = ['Femme', 'Homme', 'Enfant', 'Maison', 'Beauté']

export default function EcommerceHeader() {
  const [open, setOpen] = useState(false)
  const [cartCount] = useState(3)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="@container relative z-20 w-full bg-card text-card-foreground shadow-sm" aria-label="En-tête e-commerce">
      <div className="border-b border-border bg-muted/40 text-xs">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-3 px-4">
          <span className="text-muted-foreground">Livraison offerte dès 50 €</span>
          <div className="hidden items-center gap-4 @md:flex">
            <a href="#" className="text-muted-foreground hover:text-foreground">Aide</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Suivre ma commande</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">FR · €</a>
          </div>
        </div>
      </div>

      <div className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <a href="#" className="flex shrink-0 items-center gap-2 font-bold tracking-tight">
            <span className="h-7 w-7 rounded-md bg-primary" aria-hidden="true" />
            <span className="text-lg">Shop</span>
          </a>

          <form role="search" onSubmit={e => e.preventDefault()} className="relative hidden min-w-0 flex-1 @md:block">
            <label htmlFor="ec-search" className="sr-only">Rechercher</label>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="ec-search"
              type="search"
              placeholder="Rechercher un produit..."
              className="h-10 w-full rounded-full border border-border bg-muted/50 pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
            />
          </form>

          <div className="ml-auto flex items-center gap-1">
            <button type="button" aria-label="Favoris" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <Heart className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Mon compte" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <User className="h-4 w-4" />
            </button>
            <button type="button" aria-label={`Panier (${cartCount} articles)`} className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <ShoppingCart className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4">
          {categories.map((c, i) => (
            <a
              key={c}
              href="#"
              aria-current={i === 0 ? 'page' : undefined}
              className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm transition-colors ${
                i === 0 ? 'border-primary font-medium text-foreground' : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground'
              }`}
            >
              {c}
            </a>
          ))}
          <a href="#" className="ml-auto hidden items-center gap-1 whitespace-nowrap py-3 text-sm font-medium text-primary @lg:inline-flex">
            Soldes <ChevronDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <div className="relative mb-3">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Rechercher un produit..."
              className="h-10 w-full rounded-full border border-border bg-muted/50 pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Catégories</p>
          <ul className="space-y-1">
            {categories.map(c => (
              <li key={c}>
                <a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                  {c}
                </a>
              </li>
            ))}
          </ul>
          <a href="#" onClick={() => setOpen(false)} className="mt-2 block rounded-lg bg-primary px-3 py-2 text-center text-sm font-medium text-primary-foreground">
            Voir les soldes
          </a>
        </div>
      )}
    </header>
  )
}