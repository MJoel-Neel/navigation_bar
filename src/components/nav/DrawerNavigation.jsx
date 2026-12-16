import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Solutions', 'Tarifs', 'Docs', 'Blog', 'Support']

export default function DrawerNavigation() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation avec drawer">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Drawer
        </a>
        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            {links.slice(0, 4).map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {open && (
        <>
          <div className="fixed inset-0 top-14 z-30 bg-background/60 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden="true" />
          <aside id={menuId} className="fixed inset-y-0 left-0 z-40 w-72 max-w-[85vw] flex-col border-r border-border bg-card p-4 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-base font-semibold">Menu</span>
              <button type="button" aria-label="Fermer" onClick={() => setOpen(false)} className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="space-y-1">
              {links.map(l => (
                <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
              ))}
            </ul>
          </aside>
        </>
      )}
    </header>
  )
}