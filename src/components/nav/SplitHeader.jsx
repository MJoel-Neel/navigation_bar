import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Produit', 'Solutions', 'Tarifs', 'Documentation', 'Blog']

export default function SplitHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-background text-foreground" aria-label="En-tête principal">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
          <span className="h-6 w-6 rounded-md bg-linear-to-br from-primary to-accent" aria-hidden="true" />
          <span className="text-base">Split</span>
        </a>

        <nav aria-label="Navigation principale" className="hidden @lg:block">
          <ul className="flex items-center gap-0.5">
            {links.map(l => (
              <li key={l}>
                <a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(o => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}>
                <a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}