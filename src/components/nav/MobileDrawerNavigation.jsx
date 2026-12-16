import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Solutions', 'Tarifs', 'Documentation', 'Blog', 'Support', 'À propos']

export default function MobileDrawerNavigation() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation mobile avec drawer">
      <div className="flex h-14 items-center justify-between px-4">
        <a href="#" className="flex items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Mobile
        </a>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} onClick={() => setOpen(o => !o)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {open && (
        <>
          <div className="fixed inset-0 top-14 z-30 bg-background/70 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden="true" />
          <aside className="fixed inset-y-0 left-0 z-40 flex w-80 max-w-[85vw] flex-col bg-card shadow-2xl">
            <div className="flex h-14 items-center justify-between border-b border-border px-4">
              <span className="text-base font-semibold">Menu</span>
              <button type="button" aria-label="Fermer" onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="min-h-0 flex-1 overflow-y-auto p-3">
              <ul className="space-y-1">
                {links.map(l => (
                  <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-lg px-4 py-3 text-base font-medium text-foreground hover:bg-muted">{l}</a></li>
                ))}
              </ul>
            </nav>
          </aside>
        </>
      )}
    </header>
  )
}