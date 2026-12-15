import { useEffect, useId, useState } from 'react'
import { Expand, Menu, X } from 'lucide-react'

const links = [
  { label: 'Collection', href: '#' },
  { label: 'Atelier', href: '#' },
  { label: 'Journal', href: '#' },
  { label: 'Contact', href: '#' },
]

export default function SpaciousNavbar() {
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
      className="@container relative z-20 w-full border-b border-border bg-background text-foreground"
      aria-label="Navigation principale"
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-6 @md:px-8">
        <a href="#" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card">
            <Expand className="h-4 w-4 text-primary" />
          </span>
          <span className="text-xl font-bold tracking-tight">Atelier</span>
        </a>

        <ul className="hidden items-center gap-7 @xl:flex">
          {links.map(l => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90 @xl:inline-flex"
          >
            Prendre rendez-vous
          </a>

          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(o => !o)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground hover:bg-muted @xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id={menuId}
          className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-background p-4 shadow-xl @xl:hidden"
        >
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3.5 text-base font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-3 block rounded-full bg-primary px-5 py-3 text-center text-sm font-medium text-primary-foreground"
          >
            Prendre rendez-vous
          </a>
        </div>
      )}
    </nav>
  )
}