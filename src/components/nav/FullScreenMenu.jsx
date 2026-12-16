import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Accueil', href: '#' },
  { label: 'Produits', href: '#' },
  { label: 'Solutions', href: '#' },
  { label: 'Tarifs', href: '#' },
  { label: 'Contact', href: '#' },
]

export default function FullScreenMenu() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation plein écran">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Fullscreen
        </a>
        <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} onClick={() => setOpen(o => !o)} className="inline-flex h-9 items-center gap-2 rounded-md border border-border px-3 text-sm font-medium text-foreground hover:bg-muted">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span className="hidden sm:inline">{open ? 'Fermer' : 'Menu'}</span>
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background text-foreground">
          <div className="flex h-16 items-center justify-between border-b border-border px-4">
            <a href="#" className="flex items-center gap-2 font-semibold">
              <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Fullscreen
            </a>
            <button type="button" aria-label="Fermer le menu" onClick={() => setOpen(false)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted">
              <X className="h-4 w-4" />
            </button>
          </div>
          <nav className="flex flex-1 items-center justify-center overflow-y-auto p-6">
            <ul className="space-y-4 text-center">
              {links.map((l, i) => (
                <li key={l.label}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block text-3xl font-bold tracking-tight text-foreground hover:text-primary sm:text-5xl">
                    <span className="mr-3 text-sm font-mono text-muted-foreground">0{i + 1}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}