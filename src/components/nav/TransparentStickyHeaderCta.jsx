import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { useScrollState } from '../../lib/useScrollState.js'

const links = ['Produit', 'Solutions', 'Tarifs', 'Docs']

export default function TransparentStickyHeaderCta() {
  const [open, setOpen] = useState(false)
  const { ref, scrolled } = useScrollState()
  const solid = scrolled || open
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header
      ref={ref}
      className={`@container sticky top-0 z-30 w-full transition-colors duration-300 ${
        solid
          ? 'border-b border-border bg-card/95 text-card-foreground shadow-sm backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent text-white'
      }`}
      aria-label="Header transparent sticky CTA"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className={`flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold ${solid ? 'bg-primary text-primary-foreground' : 'bg-white/20 text-white'}`}>T</span>
          Sticky
        </a>
        <ul className="hidden items-center gap-1 @lg:flex">
          {links.map(l => (
            <li key={l}>
              <a href="#" className={`rounded-md px-3 py-2 text-sm transition-colors ${
                solid ? 'text-muted-foreground hover:bg-muted hover:text-foreground' : 'text-white/85 hover:bg-white/10 hover:text-white'
              }`}>{l}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href="#"
            className={`hidden items-center gap-1 rounded-lg px-4 py-2 text-sm font-semibold transition-colors @md:inline-flex ${
              solid ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-white text-zinc-900 hover:bg-white/90'
            }`}
          >
            Commencer <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            aria-label={open ? 'Fermer' : 'Ouvrir'}
            aria-expanded={open}
            onClick={() => setOpen(o => !o)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors @lg:hidden ${
              solid ? 'border-border text-foreground hover:bg-muted' : 'border-white/30 text-white hover:bg-white/10'
            }`}
          >
            {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
          </button>
        </div>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
          <a href="#" onClick={() => setOpen(false)} className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">
            Commencer <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </header>
  )
}