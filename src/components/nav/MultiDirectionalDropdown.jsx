import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

const menus = [
  { id: 'a', label: 'Fichier', items: ['Nouveau', 'Ouvrir', 'Enregistrer'] },
  { id: 'b', label: 'Édition', items: ['Copier', 'Coller', 'Annuler'] },
  { id: 'c', label: 'Affichage', items: ['Plein écran', 'Zoom +', 'Zoom −'] },
  { id: 'd', label: 'Aide', items: ['Documentation', 'Raccourcis', 'À propos'] },
]

export default function MultiDirectionalDropdown() {
  const [open, setOpen] = useState(null)
  const [dir, setDir] = useState('below')
  const [mobileOpen, setMobileOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && (setOpen(null), setMobileOpen(false))
    const onClick = e => ref.current && !ref.current.contains(e.target) && setOpen(null)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])

  function openMenu(id, e) {
    const rect = e.currentTarget.getBoundingClientRect()
    const container = ref.current.getBoundingClientRect()
    setDir(rect.left - container.left > container.width / 2 ? 'flip' : 'below')
    setOpen(open === id ? null : id)
  }

  return (
    <header ref={ref} className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Menu multi-directionnel">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 text-sm font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> MultiDir
        </a>
        <ul className="hidden items-center gap-0.5 @lg:flex">
          {menus.map(m => (
            <li key={m.id} className="relative">
              <button type="button" aria-expanded={open === m.id} onClick={e => openMenu(m.id, e)}
                className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                {m.label} <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {open === m.id && (
                <ul className={`absolute ${dir === 'flip' ? 'right-0' : 'left-0'} top-full z-40 mt-1 w-44 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl`}>
                  {m.items.map(i => (
                    <li key={i}><button type="button" onClick={() => setOpen(null)} className="block w-full rounded-md px-3 py-1.5 text-left text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{i}</button></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <button type="button" aria-label={mobileOpen ? 'Fermer' : 'Ouvrir'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(o => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          {menus.map(m => (
            <div key={m.id} className="py-1">
              <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{m.label}</div>
              <ul className="space-y-0.5">
                {m.items.map(i => (
                  <li key={i}><button type="button" onClick={() => setMobileOpen(false)} className="block w-full rounded-md px-3 py-2 text-left text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{i}</button></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </header>
  )
}