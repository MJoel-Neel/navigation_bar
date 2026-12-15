import { useEffect, useId, useState } from 'react'
import { Menu, Sparkles, X } from 'lucide-react'

const links = [
  { label: 'Accueil', href: '#' },
  { label: 'Produits', href: '#' },
  { label: 'Solutions', href: '#' },
  { label: 'Tarifs', href: '#' },
]

export default function GradientNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape' && open) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const gradient = 'linear-gradient(90deg, var(--primary), var(--accent), var(--primary))'

  return (
    <nav
      className="@container relative z-20 w-full border-b border-black/10 text-primary-foreground"
      style={{ backgroundImage: gradient }}
      aria-label="Navigation principale"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-foreground/15">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          Prism
        </a>

        <ul className="hidden items-center gap-1 @lg:flex">
          {links.map((l, i) => (
            <li key={l.label}>
              <a
                href={l.href}
                aria-current={i === 0 ? 'page' : undefined}
                className={`rounded-md px-3 py-2 text-sm transition-colors ${
                  i === 0
                    ? 'bg-primary-foreground/15 font-medium text-primary-foreground'
                    : 'text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-full bg-primary-foreground/15 px-2.5 py-1 text-[11px] font-medium @xl:inline-block">
            Nouveau
          </span>
          <a
            href="#"
            className="hidden rounded-lg bg-background px-3.5 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-background/90 @lg:inline-flex"
          >
            Essayer
          </a>

          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10 @lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id={menuId}
          className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-black/10 p-3 shadow-xl @lg:hidden"
          style={{ backgroundImage: gradient }}
        >
          <ul className="space-y-1">
            {links.map((l, i) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={i === 0 ? 'page' : undefined}
                  className={`block rounded-md px-3 py-2 text-sm ${
                    i === 0
                      ? 'bg-primary-foreground/15 font-medium'
                      : 'text-primary-foreground/85 hover:bg-primary-foreground/10'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-2 block rounded-lg bg-background px-3 py-2 text-center text-sm font-medium text-foreground"
          >
            Essayer
          </a>
        </div>
      )}
    </nav>
  )
}