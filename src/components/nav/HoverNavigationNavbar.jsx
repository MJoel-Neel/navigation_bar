import { useEffect, useId, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

const items = [
  {
    label: 'Produit',
    children: ['Vue d’ensemble', 'Fonctionnalités', 'Intégrations', 'Tarifs'],
  },
  {
    label: 'Ressources',
    children: ['Documentation', 'Guides', 'Blog', 'Changelog'],
  },
  { label: 'Entreprise' },
  { label: 'Contact' },
]

export default function HoverNavigationNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation au survol">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Hover
        </a>

        <ul className="hidden items-center gap-1 @lg:flex">
          {items.map(it => (
            <li
              key={it.label}
              className="group relative"
            >
              <a
                href="#"
                className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {it.label}
                {it.children && <ChevronDown className="h-3.5 w-3.5" />}
              </a>
              {it.children && (
                <ul className="invisible absolute left-0 top-full z-40 mt-1 w-56 rounded-xl border border-border bg-popover p-1 text-popover-foreground opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {it.children.map(c => (
                    <li key={c}>
                      <a href="#" className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{c}</a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#" className="hidden rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 @lg:inline-flex">Essayer</a>
          <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          {items.map(it => (
            <div key={it.label} className="py-1">
              <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{it.label}</div>
              {it.children ? (
                <ul className="space-y-0.5">
                  {it.children.map(c => (
                    <li key={c}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{c}</a></li>
                  ))}
                </ul>
              ) : (
                <a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Ouvrir</a>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  )
}