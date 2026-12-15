import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useScrollState } from '../../lib/useScrollState.js'

const links = ['Produit', 'Solutions', 'Tarifs', 'Ressources']

export default function TransparentHeroHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const { ref, scrolled } = useScrollState()
  const solid = scrolled || open

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      ref={ref}
      className={`@container w-full transition-colors duration-300 ${
        solid
          ? 'border-b border-border bg-card/95 text-card-foreground shadow-sm backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent text-white'
      }`}
      aria-label="En-tête principal"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${solid ? 'bg-primary text-primary-foreground' : 'bg-white/20 text-white'}`}>
            T
          </span>
          Transparent
        </a>

        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            {links.map(l => (
              <li key={l}>
                <a href="#" className={`rounded-md px-3 py-2 text-sm transition-colors ${solid ? 'text-muted-foreground hover:bg-muted hover:text-foreground' : 'text-white/85 hover:bg-white/10 hover:text-white'}`}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#" className={`hidden rounded-lg px-3.5 py-2 text-sm font-medium transition-colors @lg:inline-flex ${solid ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-white text-zinc-900 hover:bg-white/90'}`}>
            Essayer
          </a>
          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(o => !o)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors @lg:hidden ${solid ? 'border-border text-foreground hover:bg-muted' : 'border-white/30 text-white hover:bg-white/10'}`}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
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