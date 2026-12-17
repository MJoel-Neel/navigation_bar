import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useScrollState } from '../../lib/useScrollState.js'

const links = ['Produit', 'Solutions', 'Tarifs', 'Docs']

export default function RevealOnScrollHeader() {
  const [open, setOpen] = useState(false)
  const { ref, scrolled, direction } = useScrollState()
  const revealed = scrolled && direction === 'up'

  return (
    <header
      ref={ref}
      className={`@container sticky top-0 z-30 w-full border-b border-border bg-card text-card-foreground shadow-sm transition-all duration-300 ${
        revealed ? 'translate-y-0 opacity-100' : scrolled ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      }`}
      aria-label="Header révélé au scroll"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 text-sm font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Reveal
        </a>
        <ul className="hidden items-center gap-0.5 @lg:flex">
          {links.map(l => (
            <li key={l}>
              <a href="#" className="rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label={open ? 'Fermer' : 'Ouvrir'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}>
                <a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}