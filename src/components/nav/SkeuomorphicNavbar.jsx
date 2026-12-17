import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Tarifs', 'Contact']

export default function SkeuomorphicNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full border-b-2 border-amber-300/60 bg-gradient-to-b from-amber-100 to-amber-200 shadow-md dark:border-zinc-700 dark:from-zinc-800 dark:to-zinc-900" aria-label="Navigation skeuomorphique">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-200" style={{ textShadow: '0 1px 0 rgba(255,255,255,0.6)' }}>SKEO</a>
        <ul className="hidden items-center gap-1 @lg:flex">
          {links.map(l => <li key={l}><a href="#" className="rounded-md border border-amber-400/50 bg-gradient-to-b from-amber-50 to-amber-100 px-3 py-1.5 text-sm font-medium text-amber-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_1px_2px_rgba(0,0,0,0.15)] hover:from-amber-100 hover:to-amber-200 dark:border-zinc-700 dark:from-zinc-700 dark:to-zinc-800 dark:text-zinc-100">{l}</a></li>)}
        </ul>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-amber-400/60 bg-amber-100 text-amber-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_1px_2px_rgba(0,0,0,0.15)] dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 @lg:hidden">
          {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
        </button>
      </div>
      {open && (
        <div id={menuId} className="border-t border-amber-300/60 bg-amber-100 p-3 dark:border-zinc-700 dark:bg-zinc-800 @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md border border-amber-400/50 bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:border-zinc-700 dark:bg-zinc-700 dark:text-zinc-100">{l}</a></li>)}
          </ul>
        </div>
      )}
    </nav>
  )
}