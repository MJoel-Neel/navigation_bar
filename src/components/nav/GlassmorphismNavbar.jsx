import { useEffect, useId, useState } from 'react'
import { Menu, Sparkles, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Solutions', 'Tarifs']

export default function GlassmorphismNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav
      className="@container relative z-20 w-full border-b border-white/25 bg-linear-to-r from-white/25 via-white/10 to-white/25 text-foreground backdrop-blur-xl backdrop-saturate-150 dark:from-zinc-800/50 dark:via-zinc-900/30 dark:to-zinc-800/50"
      aria-label="Navigation glassmorphism"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <Sparkles className="h-4 w-4 text-primary" /> Glass
        </a>
        <ul className="hidden items-center gap-1 @lg:flex">
          {links.map(l => (
            <li key={l}>
              <a href="#" className="rounded-full px-3.5 py-1.5 text-sm text-foreground/80 hover:bg-white/25 hover:text-foreground dark:hover:bg-white/10">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a href="#" className="hidden rounded-full border border-white/40 bg-white/30 px-4 py-2 text-sm font-medium shadow-sm backdrop-blur hover:bg-white/50 dark:border-white/20 dark:bg-white/10 @lg:inline-flex">
          Essayer
        </a>
        <button
          type="button"
          aria-label={open ? 'Fermer' : 'Ouvrir'}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(o => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/20 hover:bg-white/40 @lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-white/20 bg-popover/95 p-3 text-popover-foreground shadow-xl backdrop-blur-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}>
                <a href="#" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm hover:bg-muted">{l}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}