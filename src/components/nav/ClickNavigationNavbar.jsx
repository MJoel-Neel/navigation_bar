import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

const menus = {
  Produit: ['Vue d’ensemble', 'Fonctionnalités', 'Intégrations', 'Tarifs'],
  Solutions: ['Startups', 'PME', 'Entreprises'],
  Ressources: ['Documentation', 'Guides', 'Blog', 'Support'],
}

export default function ClickNavigationNavbar() {
  const [open, setOpen] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuId = useId()
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && (setOpen(null), setMobileOpen(false))
    const onClick = e => ref.current && !ref.current.contains(e.target) && setOpen(null)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  return (
    <header ref={ref} className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation au clic">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> ClickNav
        </a>
        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            {Object.entries(menus).map(([label, items]) => (
              <li key={label} className="relative">
                <button type="button" aria-expanded={open === label} onClick={() => setOpen(open === label ? null : label)}
                  className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                  {label} <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open === label ? 'rotate-180' : ''}`} />
                </button>
                {open === label && (
                  <ul className="absolute left-0 top-full z-40 mt-1 w-52 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                    {items.map(i => (
                      <li key={i}><a href="#" onClick={() => setOpen(null)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{i}</a></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Contact</a></li>
          </ul>
        </nav>
        <button type="button" aria-label={mobileOpen ? 'Fermer' : 'Ouvrir'} aria-expanded={mobileOpen} aria-controls={menuId} onClick={() => setMobileOpen(o => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {mobileOpen && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          {Object.entries(menus).map(([label, items]) => (
            <div key={label} className="py-1">
              <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
              <ul className="space-y-0.5">
                {items.map(i => (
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