import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Tarifs', 'Blog']

export default function NeumorphicNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full bg-muted px-4 py-3 text-foreground" aria-label="Navigation neumorphique">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 rounded-2xl bg-muted px-4 shadow-[8px_8px_16px_rgba(0,0,0,0.08),-8px_-8px_16px_rgba(255,255,255,0.6)] dark:shadow-[8px_8px_16px_rgba(0,0,0,0.5),-8px_-8px_16px_rgba(255,255,255,0.04)]">
        <a href="#" className="flex shrink-0 items-center gap-2 text-sm font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-muted shadow-[inset_2px_2px_5px_rgba(0,0,0,0.1),inset_-2px_-2px_5px_rgba(255,255,255,0.8)] dark:shadow-[inset_2px_2px_5px_rgba(0,0,0,0.5),inset_-2px_-2px_5px_rgba(255,255,255,0.04)]">N</span>
          Neumorphic
        </a>
        <ul className="hidden items-center gap-1 @lg:flex">
          {links.map(l => <li key={l}><a href="#" className="rounded-xl px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:shadow-[inset_2px_2px_5px_rgba(0,0,0,0.1),inset_-2px_-2px_5px_rgba(255,255,255,0.8)] dark:hover:shadow-[inset_2px_2px_5px_rgba(0,0,0,0.5),inset_-2px_-2px_5px_rgba(255,255,255,0.04)]">{l}</a></li>)}
        </ul>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-muted text-foreground shadow-[3px_3px_6px_rgba(0,0,0,0.1),-3px_-3px_6px_rgba(255,255,255,0.8)] dark:shadow-[3px_3px_6px_rgba(0,0,0,0.5),-3px_-3px_6px_rgba(255,255,255,0.04)] @lg:hidden">
          {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
        </button>
      </div>
      {open && (
        <div id={menuId} className="mx-auto mt-2 max-w-5xl rounded-2xl bg-muted p-3 shadow-[8px_8px_16px_rgba(0,0,0,0.08),-8px_-8px_16px_rgba(255,255,255,0.6)] dark:shadow-[8px_8px_16px_rgba(0,0,0,0.5),-8px_-8px_16px_rgba(255,255,255,0.04)] @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 text-sm text-muted-foreground hover:text-foreground">{l}</a></li>)}
          </ul>
        </div>
      )}
    </nav>
  )
}