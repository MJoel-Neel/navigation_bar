import { useEffect, useId, useState } from 'react'
import { Menu, Moon, X } from 'lucide-react'

const links = [
  { label: 'Produit', href: '#' },
  { label: 'Solutions', href: '#' },
  { label: 'Tarifs', href: '#' },
  { label: 'Docs', href: '#' },
]

export default function DarkNavbar() {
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
      className="@container relative z-20 w-full border-b border-white/10 bg-zinc-950 text-zinc-50"
      aria-label="Navigation principale"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-zinc-950">
            <Moon className="h-3.5 w-3.5" />
          </span>
          Nocturne
        </a>

        <ul className="hidden items-center gap-1 @xl:flex">
          {links.map(l => (
            <li key={l.label}>
              <a
                href={l.href}
                className="rounded-md px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#"
            className="hidden rounded-md px-3 py-2 text-sm text-zinc-300 hover:text-white @xl:inline-flex"
          >
            Connexion
          </a>
          <a
            href="#"
            className="hidden rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-zinc-950 hover:bg-zinc-200 @xl:inline-flex"
          >
            Essayer
          </a>

          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-zinc-200 hover:bg-white/5 @xl:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id={menuId}
          className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-white/10 bg-zinc-950 p-3 shadow-xl @xl:hidden"
        >
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <a
              href="#"
              className="rounded-md border border-white/15 px-3 py-2 text-center text-sm text-zinc-200"
            >
              Connexion
            </a>
            <a
              href="#"
              className="rounded-md bg-white px-3 py-2 text-center text-sm font-medium text-zinc-950"
            >
              Essayer
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}