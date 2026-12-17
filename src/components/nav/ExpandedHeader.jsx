import { useEffect, useId, useState } from 'react'
import { ArrowUpRight, Menu, Sparkles, X } from 'lucide-react'

const links = [
  { label: 'Produits', desc: '12 composants' },
  { label: 'Solutions', desc: 'Pour chaque équipe' },
  { label: 'Clients', desc: 'Études de cas' },
  { label: 'Tarifs', desc: 'À partir de 0 €' },
]

export default function ExpandedHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Header étendu">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-24 items-center justify-between gap-4">
          <a href="#" className="flex shrink-0 items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-lg font-black text-primary-foreground">E</span>
            <span>
              <span className="block text-xl font-bold tracking-tight">Expanded</span>
              <span className="block text-[11px] text-muted-foreground">Studio · Design & Code</span>
            </span>
          </a>
          <ul className="hidden items-center gap-2 @lg:flex">
            {links.map(l => (
              <li key={l.label}>
                <a href="#" className="group flex flex-col rounded-xl px-3 py-2 hover:bg-muted">
                  <span className="text-sm font-medium">{l.label}</span>
                  <span className="text-[11px] text-muted-foreground">{l.desc}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href="#" className="hidden items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground @md:inline-flex">
              <Sparkles className="h-3.5 w-3.5" /> Démarrer
            </a>
            <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border hover:bg-muted @lg:hidden">
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l.label}>
                <a href="#" onClick={() => setOpen(false)} className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm hover:bg-muted">
                  <span>
                    <span className="block font-medium">{l.label}</span>
                    <span className="block text-xs text-muted-foreground">{l.desc}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}