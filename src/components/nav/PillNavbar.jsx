import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Home', 'Docs', 'Pricing', 'Blog']

export default function PillNavbar() {
  const [active, setActive] = useState('Home')
  const [open, setOpen] = useState(false)

  return (
    <nav aria-label="Navigation principale" className="@container relative w-full px-2 py-2">
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-2 rounded-full border border-border bg-card px-2 py-2 text-card-foreground shadow-md">
        <span className="shrink-0 px-3 text-sm font-semibold">Brand</span>

        <ul className="hidden @md:flex min-w-0 flex-1 items-center justify-center gap-0.5">
          {links.map(l => (
            <li key={l}>
              <button
                type="button"
                onClick={() => setActive(l)}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-colors ${
                  active === l
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {l}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground @md:hidden"
        >
          {open ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          Menu
        </button>
      </div>

      {open && (
        <ul className="absolute inset-x-3 top-full z-40 mt-2 max-h-[60vh] overflow-y-auto rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-xl @md:hidden">
          {links.map(l => (
            <li key={l}>
              <button
                type="button"
                onClick={() => {
                  setActive(l)
                  setOpen(false)
                }}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm ${
                  active === l
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {l}
              </button>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}