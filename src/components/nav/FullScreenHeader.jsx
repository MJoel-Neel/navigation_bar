import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'

const columns = [
  { title: 'Produit', items: ['Vue d’ensemble', 'Fonctionnalités', 'Intégrations', 'Sécurité'] },
  { title: 'Ressources', items: ['Documentation', 'Guides', 'Blog', 'Changelog'] },
  { title: 'Entreprise', items: ['À propos', 'Carrières', 'Presse', 'Contact'] },
]

export default function FullScreenHeader() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Header plein écran">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> FullHeader
        </a>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} onClick={() => setOpen(o => !o)}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium hover:bg-muted">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span>{open ? 'Fermer' : 'Menu'}</span>
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background text-foreground">
          <div className="flex h-16 items-center justify-between border-b border-border px-4">
            <a href="#" className="flex items-center gap-2 font-semibold">
              <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> FullHeader
            </a>
            <button type="button" aria-label="Fermer" onClick={() => setOpen(false)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-muted">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mx-auto grid w-full max-w-5xl flex-1 grid-cols-1 gap-8 overflow-y-auto p-6 @md:grid-cols-3">
            {columns.map(c => (
              <div key={c.title}>
                <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">{c.title}</div>
                <ul className="space-y-2">
                  {c.items.map(i => (
                    <li key={i}>
                      <a href="#" onClick={() => setOpen(false)} className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-base font-medium hover:bg-muted">
                        {i} <ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}