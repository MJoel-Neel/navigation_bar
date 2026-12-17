import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Produit', 'Solutions', 'Ressources', 'Tarifs']

export default function AsymmetricNavigation() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav aria-label="Navigation asymétrique" className="@container relative z-20 w-full bg-transparent text-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6">
        <a href="#" className="flex shrink-0 items-center gap-3">
          <span className="h-10 w-10 rounded-xl bg-white/15 backdrop-blur" aria-hidden="true" />
          <span className="text-2xl font-black tracking-tighter">ASYM<span className="text-primary">.</span></span>
        </a>
        <ul className="hidden items-center gap-0.5 @lg:flex">
          {links.map(l => (
            <li key={l}><a href="#" className="rounded-full px-3.5 py-1.5 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white">{l}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#" className="hidden rounded-full bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur hover:bg-white/20 @lg:inline-flex">Connexion</a>
          <a href="#" className="hidden rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 @lg:inline-flex">Essayer gratuitement</a>
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 hover:bg-white/10 @lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}