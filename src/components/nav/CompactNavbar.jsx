import { useEffect, useId, useState } from 'react'
import { Menu, Minimize2, X } from 'lucide-react'

const links = ['Accueil', 'Docs', 'API', 'Statut']

export default function CompactNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape' && open) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav
      className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground"
      aria-label="Navigation principale"
    >
      <div className="mx-auto flex h-11 max-w-6xl items-center justify-between gap-2 px-3">
        <div className="flex min-w-0 items-center gap-2">
          <a href="#" className="flex shrink-0 items-center gap-1.5 text-sm font-semibold">
            <Minimize2 className="h-3.5 w-3.5 text-primary" />
            Micro
          </a>
          <span className="hidden rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground @lg:inline-block">
            v2.4
          </span>
        </div>

        <ul className="hidden items-center gap-0.5 @md:flex">
          {links.map(l => (
            <li key={l}>
              <a
                href="#"
                className="rounded px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <a
            href="#"
            className="hidden h-7 items-center rounded-md bg-primary px-2.5 text-[11px] font-medium text-primary-foreground hover:bg-primary/90 @md:inline-flex"
          >
            Installer
          </a>

          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(o => !o)}
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-border text-foreground hover:bg-muted @md:hidden"
          >
            {open ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id={menuId}
          className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-card p-2 shadow-lg @md:hidden"
        >
          <ul className="space-y-0.5">
            {links.map(l => (
              <li key={l}>
                <a
                  href="#"
                  onClick={() => setOpen(false)}
                  className="block rounded px-2.5 py-1.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-1.5 block rounded-md bg-primary px-2.5 py-1.5 text-center text-[11px] font-medium text-primary-foreground"
          >
            Installer
          </a>
        </div>
      )}
    </nav>
  )
}