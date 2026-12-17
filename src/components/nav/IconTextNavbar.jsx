import { useEffect, useId, useState } from 'react'
import { Briefcase, Home, Info, Mail, Menu, Settings, X } from 'lucide-react'

const links = [
  { label: 'Accueil', icon: Home },
  { label: 'Services', icon: Briefcase },
  { label: 'À propos', icon: Info },
  { label: 'Contact', icon: Mail },
  { label: 'Paramètres', icon: Settings },
]

export default function IconTextNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation icône + texte">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold"><span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true"/>I+T</a>
        <ul className="hidden items-center gap-1 @lg:flex">
          {links.map(it => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <a href="#" className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                  <Icon className="h-3.5 w-3.5" /> {it.label}
                </a>
              </li>
            )
          })}
        </ul>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden">
          {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
        </button>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(it => {
              const Icon = it.icon
              return (
                <li key={it.label}>
                  <a href="#" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                    <Icon className="h-4 w-4" /> {it.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </nav>
  )
}