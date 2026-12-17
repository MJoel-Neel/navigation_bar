import { useEffect, useId, useState } from 'react'

const links = ['Accueil', 'Produits', 'Solutions', 'Tarifs', 'Contact']

export default function TextOnlyNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full border-b border-border bg-background text-foreground" aria-label="Navigation texte uniquement">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-6">
        <a href="#" className="shrink-0 text-sm font-bold uppercase tracking-wider">TEXTO</a>
        <ul className="hidden items-center gap-0.5 @lg:flex">
          {links.map(l => <li key={l}><a href="#" className="px-3 py-1.5 text-sm uppercase tracking-wide text-muted-foreground hover:text-foreground">{l}</a></li>)}
        </ul>
        <button type="button" aria-label={open ? 'Fermer' : 'Menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-8 items-center justify-center px-3 text-xs uppercase tracking-wider text-foreground hover:text-primary @lg:hidden">
          {open ? 'Fermer' : 'Menu'}
        </button>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-background p-3 @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => <li key={l}><a href="#" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm uppercase tracking-wide text-muted-foreground hover:text-foreground">{l}</a></li>)}
          </ul>
        </div>
      )}
    </nav>
  )
}