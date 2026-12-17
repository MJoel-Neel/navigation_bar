import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Travaux', 'À propos', 'Journal', 'Contact']

export default function PortfolioHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="@container relative z-20 w-full bg-background text-foreground" aria-label="Header portfolio">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-6">
        <a href="#" className="flex shrink-0 flex-col">
          <span className="text-lg font-black tracking-tight">CLARA MARTIN</span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Designer & Directrice artistique</span>
        </a>
        <ul className="hidden items-center gap-1 @lg:flex">
          {links.map(l => (
            <li key={l}><a href="#" className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 @md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Disponible pour missions
          </span>
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-y border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-full px-3 py-2 text-sm hover:bg-muted">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}