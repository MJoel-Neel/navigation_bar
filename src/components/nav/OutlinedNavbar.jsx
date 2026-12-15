import { useEffect, useId, useState } from 'react'
import { Frame, Menu, X } from 'lucide-react'

const links = ['Produits', 'Services', 'Études', 'Contact']

export default function OutlinedNavbar() {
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
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-md border-2 border-foreground">
            <Frame className="h-3.5 w-3.5" />
          </span>
          Contour
        </a>

        <ul className="hidden items-center gap-1 @xl:flex">
          {links.map((l, i) => (
            <li key={l}>
              <a
                href="#"
                aria-current={i === 0 ? 'page' : undefined}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                  i === 0
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground'
                }`}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#"
            className="hidden rounded-full border-2 border-primary px-4 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground @xl:inline-flex"
          >
            Commencer
          </a>

          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground hover:bg-muted @xl:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id={menuId}
          className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b-2 border-border bg-background p-3 shadow-xl @xl:hidden"
        >
          <ul className="space-y-1.5">
            {links.map((l, i) => (
              <li key={l}>
                <a
                  href="#"
                  onClick={() => setOpen(false)}
                  aria-current={i === 0 ? 'page' : undefined}
                  className={`block rounded-full border px-4 py-2 text-sm ${
                    i === 0
                      ? 'border-primary text-primary'
                      : 'border-border text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-3 block rounded-full border-2 border-primary px-4 py-2 text-center text-sm font-medium text-primary"
          >
            Commencer
          </a>
        </div>
      )}
    </nav>
  )
}