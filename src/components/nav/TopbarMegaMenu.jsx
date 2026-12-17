import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

const groups = [
  { title: 'Composants', items: ['Navbar', 'Header', 'Sidebar', 'Menu'] },
  { title: 'Ressources', items: ['Documentation', 'Guides', 'Blog', 'Changelog'] },
  { title: 'Entreprise', items: ['À propos', 'Clients', 'Carrières', 'Contact'] },
]

export default function TopbarMegaMenu() {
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
    <header ref={ref} className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Topbar avec mega menu">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> TopMega
        </a>
        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            <li>
              <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)}
                className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                Explorer <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </li>
            {['Tarifs', 'Docs', 'Blog'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>
        <button type="button" aria-label={mobileOpen ? 'Fermer' : 'Ouvrir'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(o => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full z-40 hidden border-b border-border bg-popover text-popover-foreground shadow-2xl @lg:block">
          <div className="mx-auto grid max-w-6xl grid-cols-3 gap-8 p-6">
            {groups.map(g => (
              <div key={g.title}>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">{g.title}</div>
                <ul className="space-y-1">
                  {g.items.map(i => (
                    <li key={i}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{i}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          {groups.map(g => (
            <div key={g.title} className="py-1">
              <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{g.title}</div>
              <ul className="space-y-0.5">
                {g.items.map(i => (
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