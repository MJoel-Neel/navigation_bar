import { useEffect, useId, useRef, useState } from 'react'
import { ChevronRight, Menu, X } from 'lucide-react'

const menu = [
  {
    label: 'Produits',
    items: [
      {
        label: 'Composants',
        children: [
          { label: 'Navbars', href: '#' },
          { label: 'Headers', href: '#' },
          { label: 'Sidebars', href: '#' },
        ],
      },
      {
        label: 'Outils',
        children: [
          { label: 'CLI', href: '#' },
          { label: 'Thèmes', href: '#' },
          { label: 'Playground', href: '#' },
        ],
      },
      { label: 'Marketplace', href: '#' },
    ],
  },
  { label: 'Solutions', href: '#' },
  { label: 'Tarifs', href: '#' },
]

export default function MultiLevelDropdown() {
  const [open, setOpen] = useState(false)
  const [submenu, setSubmenu] = useState(null)
  const [subsub, setSubsub] = useState(null)
  const menuId = useId()
  const ref = useRef(null)

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') { setOpen(false); setSubmenu(null); setSubsub(null) } }
    function onClick(e) { if (ref.current && !ref.current.contains(e.target)) { setOpen(false); setSubmenu(null); setSubsub(null) } }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])

  return (
    <header ref={ref} className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation multi-niveaux">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Levels
        </a>

        <ul className="hidden items-center gap-1 @lg:flex">
          {menu.map(m => (
            <li key={m.label} className="relative">
              {m.items ? (
                <>
                  <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)} className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                    {m.label} <ChevronRight className="h-3.5 w-3.5 rotate-90" />
                  </button>
                  {open && (
                    <ul className="absolute left-0 top-full z-40 mt-1 w-52 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                      {m.items.map(it => (
                        <li key={it.label} className="relative">
                          {it.children ? (
                            <>
                              <button
                                type="button"
                                aria-expanded={submenu === it.label}
                                onClick={() => setSubmenu(submenu === it.label ? null : it.label)}
                                className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                              >
                                {it.label} <ChevronRight className="h-3.5 w-3.5" />
                              </button>
                              {submenu === it.label && (
                                <ul className="absolute left-full top-0 z-50 ml-1 w-48 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                                  {it.children.map(c => (
                                    <li key={c.label}>
                                      <a href={c.href} className="block rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{c.label}</a>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </>
                          ) : (
                            <a href={it.href} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{it.label}</a>
                          )}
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

        <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          {menu.map(m => (
            <div key={m.label} className="py-1">
              <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{m.label}</div>
              {m.items && m.items.map(it => (
                <div key={it.label}>
                  <div className="px-3 py-1 text-xs text-muted-foreground">{it.label}</div>
                  {it.children && it.children.map(c => (
                    <a key={c.label} href={c.href} onClick={() => setOpen(false)} className="block rounded-md px-6 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{c.label}</a>
                  ))}
                </div>
              ))}
              {!m.items && <a href={m.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Ouvrir</a>}
            </div>
          ))}
        </div>
      )}
    </header>
  )
}