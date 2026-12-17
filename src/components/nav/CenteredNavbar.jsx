import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const left = ['Produits', 'Solutions']
const right = ['Tarifs', 'Contact']

export default function CenteredNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation centrée">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4">
        <ul className="hidden items-center gap-1 @lg:flex">
          {left.map(l => <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>)}
        </ul>
        <a href="#" className="flex items-center justify-center gap-2 font-semibold"><span className="h-7 w-7 rounded-md bg-primary" aria-hidden="true"/>Brand</a>
        <div className="flex items-center justify-end gap-1">
          <ul className="hidden items-center gap-1 @lg:flex">
            {right.map(l => <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>)}
          </ul>
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
          </button>
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {[...left, ...right].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}