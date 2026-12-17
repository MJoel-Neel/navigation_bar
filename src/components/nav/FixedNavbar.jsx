import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Tarifs', 'Support']

export default function FixedNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container sticky top-0 z-30 w-full bg-zinc-950 text-white shadow-lg" aria-label="Navigation fixe">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 text-sm font-bold tracking-tight">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[10px] font-black text-zinc-900">F</span>
          FIXED
        </a>
        <ul className="hidden items-center gap-0.5 @lg:flex">
          {links.map(l => <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-zinc-300 hover:bg-white/10 hover:text-white">{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#" className="hidden rounded-md bg-white px-3.5 py-1.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-200 @lg:inline-flex">Connexion</a>
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 text-white hover:bg-white/10 @lg:hidden">
            {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
          </button>
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto bg-zinc-950 p-3 shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-zinc-300 hover:bg-white/10 hover:text-white">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}