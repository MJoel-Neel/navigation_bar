import { useEffect, useRef, useState } from 'react'
import { Bell, ChevronDown, CreditCard, LogOut, Menu, Moon, Settings, Sun, User, Users, X } from 'lucide-react'

export default function NavigationWithProfileDropdown() {
  const [open, setOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && (setOpen(false), setMobileOpen(false))
    const onClick = e => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  return (
    <header ref={ref} className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation avec menu de profil">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Profile
        </a>
        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-0.5">
            {['Accueil', 'Produits', 'Tarifs'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Notifications" className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-card" aria-hidden="true" />
          </button>
          <div className="relative" ref={ref}>
            <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background p-1 pr-2 hover:bg-muted">
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                JD
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-emerald-500" aria-hidden="true" />
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
            {open && (
              <div className="absolute right-0 top-full z-50 mt-1 w-64 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-2xl">
                <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">JD</span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">Julien D.</div>
                    <div className="truncate text-xs text-muted-foreground">julien@example.com</div>
                  </div>
                </div>
                <ul className="py-1">
                  <li><a href="#" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><User className="h-3.5 w-3.5" /> Mon profil</a></li>
                  <li><a href="#" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><Users className="h-3.5 w-3.5" /> Équipe</a></li>
                  <li><a href="#" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><CreditCard className="h-3.5 w-3.5" /> Facturation</a></li>
                  <li><a href="#" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><Settings className="h-3.5 w-3.5" /> Paramètres</a></li>
                </ul>
                <div className="border-t border-border pt-1">
                  <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Apparence</div>
                  <div className="flex items-center gap-1 px-2 pb-2 pt-1">
                    <button type="button" aria-label="Clair" className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-md text-xs text-muted-foreground hover:bg-muted hover:text-foreground"><Sun className="h-3.5 w-3.5" /> Clair</button>
                    <button type="button" aria-label="Sombre" className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-md text-xs text-muted-foreground hover:bg-muted hover:text-foreground"><Moon className="h-3.5 w-3.5" /> Sombre</button>
                  </div>
                </div>
                <div className="border-t border-border pt-1">
                  <a href="#" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-destructive hover:bg-destructive/10"><LogOut className="h-3.5 w-3.5" /> Se déconnecter</a>
                </div>
              </div>
            )}
          </div>
          <button type="button" aria-label={mobileOpen ? 'Fermer' : 'Ouvrir'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {['Accueil', 'Produits', 'Tarifs'].map(l => (
              <li key={l}><a href="#" onClick={() => setMobileOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}