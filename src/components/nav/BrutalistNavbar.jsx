import { useEffect, useId, useState } from 'react'
import { Boxes, Menu, X } from 'lucide-react'

const links = ['TRAVAIL', 'STUDIO', 'CONTACT']

export default function BrutalistNavbar() {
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
      className="@container relative z-20 w-full border-b-2 border-foreground bg-background font-mono text-foreground"
      aria-label="Navigation principale"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a
          href="#"
          className="flex shrink-0 items-center gap-2 border-2 border-foreground bg-primary px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground"
        >
          <Boxes className="h-3.5 w-3.5" />
          RAW/01
        </a>

        <ul className="hidden items-center gap-1 @lg:flex">
          {links.map((l, i) => (
            <li key={l}>
              <a
                href="#"
                aria-current={i === 0 ? 'page' : undefined}
                className={`border-2 px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  i === 0
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-transparent hover:border-foreground hover:bg-foreground hover:text-background'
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
            className="hidden border-2 border-foreground bg-foreground px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-background shadow-[3px_3px_0_0_var(--primary)] @lg:inline-flex"
          >
            DEVIS
          </a>

          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center border-2 border-foreground bg-background text-foreground hover:bg-foreground hover:text-background @lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id={menuId}
          className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b-2 border-foreground bg-background p-3 shadow-[4px_4px_0_0_var(--foreground)] @lg:hidden"
        >
          <ul className="space-y-1.5">
            {links.map((l, i) => (
              <li key={l}>
                <a
                  href="#"
                  onClick={() => setOpen(false)}
                  aria-current={i === 0 ? 'page' : undefined}
                  className={`block border-2 px-3 py-2 text-xs font-bold uppercase tracking-wider ${
                    i === 0
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-foreground hover:bg-primary hover:text-primary-foreground'
                  }`}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-2 block border-2 border-foreground bg-foreground px-3 py-2 text-center text-xs font-bold uppercase tracking-wider text-background shadow-[3px_3px_0_0_var(--primary)]"
          >
            DEVIS
          </a>
        </div>
      )}
    </nav>
  )
}