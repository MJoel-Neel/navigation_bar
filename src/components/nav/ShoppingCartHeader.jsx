import { useEffect, useRef, useState } from 'react'
import { Heart, Menu, Search, ShoppingBag, Trash2, X } from 'lucide-react'

const initialItems = [
  { id: 1, name: 'Navbar Pro', price: '29,00 €', qty: 1 },
  { id: 2, name: 'Header Glass', price: '19,00 €', qty: 2 },
]

export default function ShoppingCartHeader() {
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [items, setItems] = useState(initialItems)
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && (setCartOpen(false), setMobileOpen(false))
    const onClick = e => ref.current && !ref.current.contains(e.target) && setCartOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  const count = items.reduce((n, i) => n + i.qty, 0)
  const total = items.reduce((n, i) => n + parseFloat(i.price.replace(',', '.')) * i.qty, 0).toFixed(2).replace('.', ',')
  return (
    <header ref={ref} className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Header panier">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <button type="button" aria-label={mobileOpen ? 'Fermer' : 'Ouvrir'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(o => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
        <a href="#" className="shrink-0 text-base font-bold tracking-tight">STORE</a>
        <form role="search" onSubmit={e => e.preventDefault()} className="hidden min-w-0 flex-1 @md:block">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input type="search" placeholder="Rechercher..." className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-9 pr-3 text-sm outline-none focus:border-primary" />
          </div>
        </form>
        <div className="ml-auto flex items-center gap-1.5">
          <button type="button" aria-label="Favoris" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
            <Heart className="h-4 w-4" />
          </button>
          <div className="relative">
            <button type="button" aria-label={`Panier (${count} articles)`} aria-expanded={cartOpen} onClick={() => setCartOpen(o => !o)}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <ShoppingBag className="h-4 w-4" />
              {count > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">{count}</span>
              )}
            </button>
            {cartOpen && (
              <div className="absolute right-0 top-full z-50 mt-1 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-popover p-3 text-popover-foreground shadow-2xl">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold">Panier ({count})</span>
                  <button type="button" onClick={() => setCartOpen(false)} className="rounded p-1 text-muted-foreground hover:bg-muted"><X className="h-3.5 w-3.5" /></button>
                </div>
                <ul className="max-h-64 space-y-2 overflow-y-auto">
                  {items.map(it => (
                    <li key={it.id} className="flex items-center gap-2 rounded-lg border border-border p-2 text-xs">
                      <div className="h-10 w-10 shrink-0 rounded bg-muted" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium">{it.name}</div>
                        <div className="text-muted-foreground">{it.price} × {it.qty}</div>
                      </div>
                      <button type="button" aria-label={`Retirer ${it.name}`} onClick={() => setItems(prev => prev.filter(x => x.id !== it.id))}
                        className="rounded p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                  {items.length === 0 && <li className="py-4 text-center text-xs text-muted-foreground">Votre panier est vide.</li>}
                </ul>
                <div className="mt-3 border-t border-border pt-2">
                  <div className="flex items-center justify-between text-sm font-semibold"><span>Total</span><span>{total} €</span></div>
                  <a href="#" className="mt-2 block rounded-lg bg-primary px-3 py-2 text-center text-sm font-medium text-primary-foreground">Commander</a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <div className="relative mb-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input type="search" placeholder="Rechercher..." className="h-9 w-full rounded-md border border-border bg-muted/50 pl-8 pr-3 text-sm" />
          </div>
          <ul className="space-y-1">
            {['Accueil', 'Nouveautés', 'Catégories', 'Promotions', 'Contact'].map(l => (
              <li key={l}><a href="#" onClick={() => setMobileOpen(false)} className="block rounded-md px-3 py-2 text-sm hover:bg-muted">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}