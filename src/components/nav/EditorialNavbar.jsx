import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['À la une', 'Culture', 'Opinion', 'Dossiers']

export default function EditorialNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full border-b border-border bg-background text-foreground" aria-label="Navigation éditoriale">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-baseline gap-1" style={{ fontFamily: 'Georgia, serif' }}>
          <span className="text-2xl font-bold italic tracking-tight">Journal</span>
          <span className="ml-1 text-xs uppercase tracking-widest text-primary">Est. 2024</span>
        </a>
        <ul className="hidden items-center gap-4 @lg:flex">
          {links.map(l => <li key={l}><a href="#" className="text-sm font-medium uppercase tracking-wider hover:text-primary" style={{ fontFamily: 'Georgia, serif' }}>{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#" className="hidden rounded-md border border-foreground px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest hover:bg-foreground hover:text-background @lg:inline-flex">S’abonner</a>
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-foreground text-foreground hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
          </button>
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-background p-3 @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => <li key={l}><a href="#" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm font-medium uppercase tracking-wider" style={{ fontFamily: 'Georgia, serif' }}>{l}</a></li>)}
          </ul>
        </div>
      )}
    </nav>
  )
}