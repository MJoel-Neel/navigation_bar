import { useEffect, useRef, useState } from 'react'
import { ChevronRight, Menu, X } from 'lucide-react'

const menu = [
  { label: 'Composants', children: [{ label: 'Navbars', href: '#' }, { label: 'Headers', href: '#' }, { label: 'Sidebars', href: '#' }, { label: 'Menus', href: '#' }] },
  { label: 'Ressources', children: [{ label: 'Docs', href: '#' }, { label: 'Guides', href: '#' }, { label: 'Blog', href: '#' }] },
  { label: 'Tarifs', href: '#' },
  { label: 'Contact', href: '#' },
]

export default function NestedDropdownMenu() {
  const [open, setOpen] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && (setOpen(null), setMobileOpen(false))
    const onClick = e => ref.current && !ref.current.contains(e.target) && setOpen(null)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  return (
    <header ref={ref} className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Dropdown imbriqué">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Nested
        </a>
        <ul className="hidden items-center gap-1 @lg:flex">
          {menu.map(m => (
            <li key={m.label} className="relative">
              {m.children ? (
                <>
                  <button type="button" aria-expanded={open === m.label} onClick={() => setOpen(open === m.label ? null : m.label)}
                    className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                    {m.label} <ChevronRight className="h-3.5 w-3.5 rotate-90" />
                  </button>
                  {open === m.label && (
                    <ul className="absolute left-0 top-full z-40 mt-1 w-52 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                      {m.children.map(c => (
                        <li key={c.label}>
                          <a href={c.href} onClick={() => setOpen(null)}
                            className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                            {c.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <a href={m.href} className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{m.label}</a>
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
          <ul className="space-y-1">
            {menu.map(m => (
              <li key={m.label}>
                {m.children ? (
                  <>
                    <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{m.label}</div>
                    <ul className="space-y-0.5 pl-3">
                      {m.children.map(c => (
                        <li key={c.label}><a href={c.href} onClick={() => setMobileOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{c.label}</a></li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <a href={m.href} onClick={() => setMobileOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{m.label}</a>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}