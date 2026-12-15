import { useEffect, useId, useState } from 'react'
import { Menu, Sun, X } from 'lucide-react'

const links = [
  { label: 'Produit', href: '#' },
  { label: 'Fonctions', href: '#' },
  { label: 'Tarifs', href: '#' },
  { label: 'Blog', href: '#' },
]

export default function LightNavbar() {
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
      className="@container relative z-20 w-full border-b border-zinc-200 bg-white text-zinc-900"
      aria-label="Navigation principale"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <Sun className="h-4 w-4" />
          </span>
          Lumen
        </a>

        <ul className="hidden items-center gap-1 @lg:flex">
          {links.map(l => (
            <li key={l.label}>
              <a
                href={l.href}
                className="rounded-md px-3 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#"
            className="hidden rounded-md px-3 py-2 text-sm text-zinc-600 hover:text-zinc-900 @lg:inline-flex"
          >
            Connexion
          </a>
          <a
            href="#"
            className="hidden rounded-lg bg-zinc-900 px-3.5 py-2 text-sm font-medium text-white hover:bg-zinc-700 @lg:inline-flex"
          >
            Démarrer
          </a>

          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 text-zinc-700 hover:bg-zinc-100 @lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id={menuId}
          className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-zinc-200 bg-white p-3 shadow-xl @lg:hidden"
        >
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-2 block rounded-lg bg-zinc-900 px-3 py-2 text-center text-sm font-medium text-white"
          >
            Démarrer
          </a>
        </div>
      )}
    </nav>
  )
}