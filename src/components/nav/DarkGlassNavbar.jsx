import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Solutions', 'Tarifs']

export default function DarkGlassNavbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav
      className="@container relative z-20 w-full border-b border-border bg-card/75 text-card-foreground shadow-sm backdrop-blur-xl"
      aria-label="Navigation principale"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="shrink-0 font-semibold tracking-tight">
          Brand<span className="text-primary">.</span>
        </a>

        <ul className="hidden @md:flex items-center gap-6">
          {links.map(l => (
            <li key={l}>
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#"
            className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm @md:inline-flex"
          >
            Essayer
          </a>
          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-card/95 p-3 shadow-xl backdrop-blur-xl @md:hidden">
          <div className="space-y-1">
            {links.map(l => (
              <a
                key={l}
                href="#"
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {l}
              </a>
            ))}
            <a
              href="#"
              className="mt-2 block rounded-full bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground"
            >
              Essayer
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}