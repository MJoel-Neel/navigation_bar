import { useEffect, useId, useState } from 'react'
import {
  Compass,
  CreditCard,
  Home,
  LifeBuoy,
  Menu,
  PanelsTopLeft,
  Plus,
  X,
} from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Explorer', icon: Compass },
  { label: 'Tarifs', icon: CreditCard },
  { label: 'Support', icon: LifeBuoy },
]

export default function CardBasedNavbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Accueil')
  const menuId = useId()

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape' && open) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav
      className="@container relative z-20 w-full border-b border-border bg-background text-foreground"
      aria-label="Navigation principale"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-card">
            <PanelsTopLeft className="h-4 w-4 text-primary" />
          </span>
          Tiles
        </a>

        <ul className="hidden items-center gap-2 @lg:flex">
          {items.map(it => {
            const Icon = it.icon
            const isActive = active === it.label
            return (
              <li key={it.label}>
                <button
                  type="button"
                  onClick={() => setActive(it.label)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex flex-col items-center justify-center gap-1 rounded-xl border px-3.5 py-2 text-[11px] font-medium transition-colors ${
                    isActive
                      ? 'border-primary/60 bg-primary/10 text-primary'
                      : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {it.label}
                </button>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#"
            className="hidden flex-col items-center justify-center gap-1 rounded-xl bg-primary px-4 py-2 text-[11px] font-semibold text-primary-foreground hover:bg-primary/90 @lg:flex"
          >
            <Plus className="h-4 w-4" />
            Nouveau
          </a>

          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:bg-muted @lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id={menuId}
          className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-background p-3 shadow-xl @lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {items.map(it => {
              const Icon = it.icon
              const isActive = active === it.label
              return (
                <li key={it.label}>
                  <button
                    type="button"
                    onClick={() => {
                      setActive(it.label)
                      setOpen(false)
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex w-full flex-col items-center justify-center gap-1.5 rounded-xl border px-3 py-3 text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-primary/60 bg-primary/10 text-primary'
                        : 'border-border bg-card text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {it.label}
                  </button>
                </li>
              )
            })}
          </ul>
          <a
            href="#"
            className="mt-2 flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground"
          >
            <Plus className="h-4 w-4" /> Nouveau
          </a>
        </div>
      )}
    </nav>
  )
}