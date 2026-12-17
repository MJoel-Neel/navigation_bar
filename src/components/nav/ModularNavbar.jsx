import { useEffect, useId, useState } from 'react'
import { Grid2x2, Menu, X } from 'lucide-react'

const modules = ['Accueil', 'Produits', 'Clients', 'Tarifs', 'Docs']

export default function ModularNavbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Accueil')
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full bg-muted/40 px-3 py-2.5 text-foreground" aria-label="Navigation modulaire">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-1.5">
        <a href="#" className="mr-2 flex shrink-0 items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-semibold shadow-sm">
          <Grid2x2 className="h-4 w-4 text-primary" /> Modulaire
        </a>
        <ul className="hidden flex-1 items-center gap-1.5 @lg:flex">
          {modules.map(m => (
            <li key={m}>
              <button
                type="button"
                onClick={() => setActive(m)}
                aria-current={active === m ? 'page' : undefined}
                className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                  active === m
                    ? 'border-primary/50 bg-primary/10 font-medium text-primary'
                    : 'border-border bg-card text-muted-foreground hover:border-border-strong hover:text-foreground'
                }`}
              >
                {m}
              </button>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-1.5">
          <a href="#" className="hidden rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium hover:bg-muted @md:inline-flex">Connexion</a>
          <a href="#" className="hidden rounded-lg bg-primary px-3.5 py-1.5 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 @md:inline-flex">Essayer</a>
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-3 top-full z-40 mt-1 max-h-[70vh] overflow-y-auto rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="grid grid-cols-2 gap-1.5">
            {modules.map(m => (
              <li key={m}>
                <button type="button" onClick={() => { setActive(m); setOpen(false) }} className="w-full rounded-lg border border-border bg-card px-3 py-2 text-left text-sm">
                  {m}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}