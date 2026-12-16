import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Accueil', href: '#', active: true },
  { label: 'Produits', href: '#' },
  { label: 'Tarifs', href: '#' },
  { label: 'Blog', href: '#' },
  { label: 'Contact', href: '#' },
]

export default function HamburgerNavigation() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="@container relative z-20 flex h-16 items-center justify-between px-4 text-card-foreground" aria-label="Navigation hamburger">
      <button
        type="button"
        aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground hover:bg-muted"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <span className="text-sm font-semibold tracking-tight">Hamburger</span>

      <span className="w-11" aria-hidden="true" />

      {open && (
        <>
          <div className="fixed inset-0 top-16 z-30 bg-background/60 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden="true" />
          <nav className="fixed inset-y-0 left-0 top-0 z-40 w-72 max-w-[85vw] border-r border-border bg-card p-4 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-base font-semibold">Menu</span>
              <button type="button" aria-label="Fermer le menu" onClick={() => setOpen(false)} className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="space-y-1">
              {links.map(l => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={l.active ? 'page' : undefined}
                    className={`block rounded-lg px-3 py-3 text-base font-medium ${
                      l.active ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </header>
  )
}