import { useEffect, useId, useState } from 'react'
import { Layers, Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Solutions', 'Tarifs']

export default function GlassPanelNavbar() {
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
      className="@container relative z-20 w-full px-3 pt-3 text-foreground"
      aria-label="Navigation principale"
    >
      <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-3 overflow-hidden rounded-2xl border border-border/60 bg-background/55 px-4 py-3 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        {/* Reflet supérieur du panneau de verre */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-white/25 to-transparent opacity-60 dark:from-white/10"
          aria-hidden="true"
        />

        <div className="relative z-10 flex w-full items-center justify-between gap-3">
          <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-border/60 bg-background/70">
              <Layers className="h-3.5 w-3.5 text-primary" />
            </span>
            Aura
          </a>

          <ul className="hidden items-center gap-1 @xl:flex">
            {links.map(l => (
              <li key={l}>
                <a
                  href="#"
                  className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-background/70 hover:text-foreground"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#"
              className="hidden rounded-lg border border-border/70 bg-background/60 px-3.5 py-2 text-sm font-medium text-foreground backdrop-blur hover:bg-background/80 @xl:inline-flex"
            >
              Se connecter
            </a>

            <button
              type="button"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen(o => !o)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-background/60 text-foreground hover:bg-background/80 @xl:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          id={menuId}
          className="absolute inset-x-3 top-full z-40 mt-1 max-h-[70vh] overflow-y-auto rounded-2xl border border-border/60 bg-background/90 p-3 shadow-xl backdrop-blur-xl @xl:hidden"
        >
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}>
                <a
                  href="#"
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-2 block rounded-lg border border-border/70 bg-background/70 px-3 py-2 text-center text-sm font-medium text-foreground"
          >
            Se connecter
          </a>
        </div>
      )}
    </nav>
  )
}