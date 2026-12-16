import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Accueil', href: '#', active: true },
  { label: 'Produits', href: '#' },
  { label: 'Solutions', href: '#' },
  { label: 'Tarifs', href: '#' },
  { label: 'Documentation', href: '#' },
  { label: 'Blog', href: '#' },
  { label: 'Contact', href: '#' },
]

export default function HeaderNavigationDrawer() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Header avec drawer">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Drawer
        </a>

        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            {links.slice(0, 4).map(l => (
              <li key={l.label}>
                <a href={l.href} aria-current={l.active ? 'page' : undefined} className={`rounded-md px-3 py-2 text-sm ${l.active ? 'bg-primary/10 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(o => !o)}
          className="inline-flex h-9 items-center gap-2 rounded-md border border-border px-3 text-sm font-medium text-foreground hover:bg-muted"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span className="hidden sm:inline">Menu</span>
        </button>
      </div>

      {open && (
        <>
          <div className="fixed inset-0 top-16 z-30 bg-background/60 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden="true" />
          <aside
            id={menuId}
            className="fixed inset-y-0 right-0 z-40 flex w-80 max-w-[85vw] flex-col border-l border-border bg-card text-card-foreground shadow-2xl"
          >
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              <span className="text-base font-semibold">Navigation</span>
              <button type="button" aria-label="Fermer" onClick={() => setOpen(false)} className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav aria-label="Navigation du drawer" className="min-h-0 flex-1 overflow-y-auto p-4">
              <ul className="space-y-1">
                {links.map(l => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={l.active ? 'page' : undefined}
                      className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                        l.active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </>
      )}
    </header>
  )
}