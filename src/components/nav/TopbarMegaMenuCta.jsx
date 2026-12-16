import { useEffect, useId, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'

const mega = [
  { title: 'Navbars', desc: '12 variantes', items: ['Top', 'Floating', 'Pill'] },
  { title: 'Headers', desc: '10 variantes', items: ['Standard', 'Double-row', 'Centered'] },
  { title: 'Sidebars', desc: '8 variantes', items: ['Left', 'Dual', 'Rail'] },
]

export default function TopbarMegaMenuCta() {
  const [open, setOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuId = useId()
  const ref = useRef(null)

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') { setOpen(false); setMobileOpen(false) } }
    function onClick(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])

  return (
    <header ref={ref} className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground shadow-sm" aria-label="Topbar avec mega menu et CTA">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Mega+
        </a>

        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            <li>
              <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)} className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                Composants <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </li>
            {['Tarifs', 'Docs', 'Blog'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#" className="hidden rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 hover:bg-primary/90 @md:inline-flex">
            Essayer <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </a>

          <button type="button" aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={mobileOpen} aria-controls={menuId} onClick={() => setMobileOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden">
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full z-40 hidden border-b border-border bg-popover p-6 text-popover-foreground shadow-2xl @lg:block">
          <div className="mx-auto grid max-w-6xl grid-cols-[1fr_1fr_1fr_280px] gap-6">
            {mega.map(m => (
              <div key={m.title}>
                <div className="text-sm font-semibold">{m.title}</div>
                <div className="text-[11px] text-muted-foreground">{m.desc}</div>
                <ul className="mt-2 space-y-1">
                  {m.items.map(i => (
                    <li key={i}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{i}</a></li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="rounded-xl border border-border bg-muted/40 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">Nouveau</div>
              <div className="mt-1 text-base font-bold">Pack Complet</div>
              <p className="mt-1 text-xs text-muted-foreground">Tous les composants, prêts à l’emploi, avec support CSS et Tailwind.</p>
              <a href="#" onClick={() => setOpen(false)} className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                En savoir plus <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          {mega.map(m => (
            <div key={m.title} className="py-1">
              <div className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{m.title}</div>
              <ul className="space-y-0.5">
                {m.items.map(i => (
                  <li key={i}><a href="#" onClick={() => setMobileOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{i}</a></li>
                ))}
              </ul>
            </div>
          ))}
          <a href="#" onClick={() => setMobileOpen(false)} className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">
            Essayer <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </header>
  )
}