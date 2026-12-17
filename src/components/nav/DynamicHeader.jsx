import { useEffect, useState } from 'react'
import { Briefcase, Home, ShoppingBag, Users } from 'lucide-react'

const modes = {
  home: { label: 'Accueil', links: ['Produit', 'Solutions', 'Tarifs', 'Blog'], icon: Home },
  shop: { label: 'Boutique', links: ['Nouveautés', 'Femme', 'Homme', 'Soldes'], icon: ShoppingBag },
  team: { label: 'Équipe', links: ['Projets', 'Membres', 'Planning', 'Rapports'], icon: Users },
  business: { label: 'Business', links: ['Clients', 'Devis', 'Factures', 'Support'], icon: Briefcase },
}

export default function DynamicHeader() {
  const [mode, setMode] = useState('home')
  const [open, setOpen] = useState(false)
  const current = modes[mode]
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Header dynamique">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" />
          <select value={mode} onChange={e => setMode(e.target.value)} aria-label="Changer de mode"
            className="rounded-md border border-border bg-background px-2 py-1 text-sm font-medium">
            {Object.entries(modes).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
        <nav aria-label="Navigation dynamique" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            {current.links.map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} onClick={() => setOpen(o => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
          {open ? '×' : '☰'}
        </button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {current.links.map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm hover:bg-muted">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}