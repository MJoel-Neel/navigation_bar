import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Monitor, Moon, Palette, Sun } from 'lucide-react'

const themes = [
  { id: 'light', label: 'Clair', icon: Sun },
  { id: 'dark', label: 'Sombre', icon: Moon },
  { id: 'system', label: 'Système', icon: Monitor },
]
const accents = [
  { id: 'primary', label: 'Par défaut', swatch: 'bg-primary' },
  { id: 'emerald', label: 'Émeraude', swatch: 'bg-emerald-500' },
  { id: 'violet', label: 'Violet', swatch: 'bg-violet-500' },
  { id: 'amber', label: 'Ambre', swatch: 'bg-amber-500' },
]

export default function NavigationWithThemeSwitcher() {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState('system')
  const [accent, setAccent] = useState('primary')
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    const onClick = e => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  return (
    <nav aria-label="Navigation avec sélecteur de thème" className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> ThemeNav
        </a>
        <ul className="hidden items-center gap-0.5 @lg:flex">
          {['Accueil', 'Produits', 'Tarifs', 'Blog'].map(l => (
            <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
          ))}
        </ul>
        <div className="relative" ref={ref}>
          <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-sm hover:bg-muted">
            <Palette className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="hidden sm:inline">{themes.find(t => t.id === mode)?.label}</span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
          {open && (
            <div className="absolute right-0 top-full z-50 mt-1 w-64 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-2xl">
              <div className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Mode</div>
              {themes.map(t => {
                const Icon = t.icon
                return (
                  <button key={t.id} type="button" onClick={() => setMode(t.id)}
                    className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm ${mode === t.id ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                    <Icon className="h-3.5 w-3.5" /> {t.label}
                    {mode === t.id && <Check className="ml-auto h-3.5 w-3.5" />}
                  </button>
                )
              })}
              <div className="mt-1 border-t border-border px-2 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Couleur d’accent</div>
              <div className="grid grid-cols-4 gap-1.5 px-2 pb-2 pt-1">
                {accents.map(a => (
                  <button key={a.id} type="button" title={a.label} aria-label={a.label} onClick={() => setAccent(a.id)}
                    className={`flex h-8 items-center justify-center rounded-md border ${accent === a.id ? 'border-primary' : 'border-border'} hover:bg-muted`}>
                    <span className={`h-4 w-4 rounded-full ${a.swatch}`} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}