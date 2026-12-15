import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useScrollState } from '../../lib/useScrollState.js'

const links = ['Produit', 'Solutions', 'Tarifs', 'Support']

export default function ShrinkingHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const { ref, scrolled } = useScrollState()
  const compact = scrolled && !open

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      ref={ref}
      className="@container sticky top-0 z-30 w-full border-b border-border bg-card text-card-foreground shadow-sm transition-all duration-300"
      aria-label="En-tête principal"
    >
      <div className={`mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 transition-all duration-300 ${compact ? 'h-12' : 'h-16'}`}>
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className={`flex items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground transition-all duration-300 ${compact ? 'h-6 w-6' : 'h-7 w-7'}`}>S</span>
          <span className={`tracking-tight transition-all duration-300 ${compact ? 'text-sm' : 'text-base'}`}>Shrinking</span>
        </a>

        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            {links.map(l => (
              <li key={l}>
                <a href="#" className={`rounded-md text-muted-foreground transition-all duration-300 hover:bg-muted hover:text-foreground ${compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-2 text-sm'}`}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#" className={`hidden rounded-lg bg-primary font-medium text-primary-foreground transition-all duration-300 @lg:inline-flex ${compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-sm'}`}>
            Essayer
          </a>
          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(o => !o)}
            className={`inline-flex items-center justify-center rounded-md border border-border text-foreground transition-all duration-300 hover:bg-muted @lg:hidden ${compact ? 'h-7 w-7' : 'h-9 w-9'}`}
          >
            {open ? <X className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} /> : <Menu className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}>
                <a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a>
              </li>
            ))}
          </ul>
          <a href="#" onClick={() => setOpen(false)} className="mt-2 block rounded-lg bg-primary px-3 py-2 text-center text-sm font-medium text-primary-foreground">Essayer</a>
        </div>
      )}
    </header>
  )
}