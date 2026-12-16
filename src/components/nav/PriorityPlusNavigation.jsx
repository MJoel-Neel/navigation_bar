import { useEffect, useState } from 'react'
import { ChevronDown, Plus } from 'lucide-react'

export default function PriorityPlusNavigation() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav aria-label="Navigation Priority+" className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Priority+
        </a>
        <ul className="flex items-center gap-1">
          <li><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Accueil</a></li>
          <li className="hidden @md:block"><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Produit</a></li>
          <li className="hidden @lg:block"><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Solutions</a></li>
          <li className="hidden @xl:block"><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Tarifs</a></li>
          <li className="hidden @2xl:block"><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Documentation</a></li>
        </ul>
        <div className="relative ml-auto">
          <button type="button" aria-haspopup="menu" aria-expanded={open} aria-label="Plus de liens" onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 items-center gap-1 rounded-md border border-border bg-background px-2.5 text-sm text-foreground hover:bg-muted">
            <Plus className="h-3.5 w-3.5" />
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          {open && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} aria-hidden="true" />
              <ul className="absolute right-0 top-full z-40 mt-1 w-48 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                <li><a href="#" className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Blog</a></li>
                <li><a href="#" className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">À propos</a></li>
                <li><a href="#" className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Contact</a></li>
              </ul>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}