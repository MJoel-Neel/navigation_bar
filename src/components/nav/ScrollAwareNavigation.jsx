import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useScrollState } from '../../lib/useScrollState.js'

const links = ['Accueil', 'Produits', 'Tarifs', 'Docs']

export default function ScrollAwareNavigation() {
  const [open, setOpen] = useState(false)
  const { ref, scrolled } = useScrollState()
  return (
    <header ref={ref} className={`@container sticky top-0 z-30 w-full transition-all duration-300 ${scrolled ? 'bg-card/95 shadow-lg backdrop-blur-xl' : 'bg-card'}`} aria-label="Navigation scroll-aware">
      <div className={`mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 transition-all duration-300 ${scrolled ? 'h-12' : 'h-16'}`}>
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className={`flex items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground transition-all ${scrolled ? 'h-6 w-6' : 'h-7 w-7'}`}>S</span>
          <span className={`tracking-tight transition-all ${scrolled ? 'text-sm' : 'text-base'}`}>ScrollAware</span>
        </a>
        <ul className="hidden items-center gap-0.5 @lg:flex">
          {links.map(l => (
            <li key={l}>
              <a href="#" className={`rounded-md text-muted-foreground hover:bg-muted hover:text-foreground ${scrolled ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-sm'}`}>{l}</a>
            </li>
          ))}
        </ul>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} onClick={() => setOpen(o => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {scrolled && (
        <div className="h-1 bg-primary transition-all" style={{ width: '100%', opacity: 0.8 }} aria-hidden="true" />
      )}
      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>)}
          </ul>
        </div>
      )}
    </header>
  )
}