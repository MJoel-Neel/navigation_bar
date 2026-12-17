import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'À propos', 'Travaux', 'Contact']

export default function TypographyNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full border-b border-border bg-background text-foreground" aria-label="Navigation typographique">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-3 px-6">
        <a href="#" className="shrink-0 text-3xl font-black uppercase tracking-tighter">Typo</a>
        <ul className="hidden items-center gap-6 @lg:flex">
          {links.map(l => <li key={l}><a href="#" className="text-base font-medium tracking-tight hover:text-primary">{l}</a></li>)}
        </ul>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden">
          {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
        </button>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-background p-4 @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => <li key={l}><a href="#" onClick={() => setOpen(false)} className="block px-3 py-2.5 text-base font-medium tracking-tight hover:text-primary">{l}</a></li>)}
          </ul>
        </div>
      )}
    </nav>
  )
}