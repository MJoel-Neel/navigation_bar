import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Produit', 'Solutions', 'Tarifs', 'Docs']

export default function TransparentBlurNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full border-b border-white/15 bg-black/20 text-white backdrop-blur-xl" aria-label="Navigation transparente floutée">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 text-sm font-semibold"><span className="h-6 w-6 rounded-md bg-white/20" aria-hidden="true"/>Blur</a>
        <ul className="hidden items-center gap-1 @lg:flex">
          {links.map(l => <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white">{l}</a></li>)}
        </ul>
        <a href="#" className="hidden rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-zinc-900 @lg:inline-flex">Essayer</a>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/30 hover:bg-white/10 @lg:hidden">
          {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
        </button>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-white/15 bg-zinc-900/95 p-3 text-white backdrop-blur-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white">{l}</a></li>)}
          </ul>
        </div>
      )}
    </nav>
  )
}