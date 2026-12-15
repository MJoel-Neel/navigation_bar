import { useEffect, useRef, useState } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'

const pages = [
  { title: 'Dashboard', desc: 'Vue d’ensemble', svg: 'm1' },
  { title: 'Analytics', desc: 'Mesures temps réel', svg: 'm2' },
  { title: 'Rapports', desc: 'Exports et historique', svg: 'm3' },
]
const components = [
  { title: 'Boutons', desc: 'Actions', svg: 'c1' },
  { title: 'Cartes', desc: 'Conteneurs', svg: 'c2' },
  { title: 'Formulaires', desc: 'Saisie', svg: 'c3' },
]

function ThumbSvg({ variant }) {
  const id = `grad-${variant}`
  return (
    <svg viewBox="0 0 120 68" className="h-16 w-full rounded-lg border border-border">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.75" />
        </linearGradient>
      </defs>
      <rect width="120" height="68" rx="8" fill={`url(#${id})`} />
      <rect x="10" y="12" width="44" height="6" rx="3" fill="var(--primary-foreground)" opacity="0.9" />
      <rect x="10" y="24" width="80" height="4" rx="2" fill="var(--primary-foreground)" opacity="0.45" />
      <rect x="10" y="34" width="60" height="4" rx="2" fill="var(--primary-foreground)" opacity="0.3" />
      <circle cx="98" cy="46" r="12" fill="var(--primary-foreground)" opacity="0.18" />
    </svg>
  )
}

export default function MegaMenuHeader() {
  const [open, setOpen] = useState(null)
  const ref = useRef(null)

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setOpen(null)
    }
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  return (
    <header
      ref={ref}
      className="@container relative z-30 w-full border-b border-border bg-card text-card-foreground shadow-sm"
      aria-label="En-tête principal"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="shrink-0 font-semibold">
          Brand
        </a>

        <nav aria-label="Navigation principale" className="hidden @md:flex items-center gap-1">
          <button
            type="button"
            aria-expanded={open === 'pages'}
            onClick={() => setOpen(open === 'pages' ? null : 'pages')}
            className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            Pages <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-expanded={open === 'components'}
            onClick={() => setOpen(open === 'components' ? null : 'components')}
            className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            Composants <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <a
            href="#"
            className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            Tarifs
          </a>
        </nav>

        <button
          type="button"
          aria-label={open === 'mobile' ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open === 'mobile'}
          onClick={() => setOpen(open === 'mobile' ? null : 'mobile')}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @md:hidden"
        >
          {open === 'mobile' ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open === 'pages' && (
        <div className="absolute inset-x-0 top-full z-40 hidden border-b border-border bg-popover text-popover-foreground shadow-xl @md:block">
          <ul className="mx-auto grid max-w-6xl grid-cols-3 gap-3 p-4">
            {pages.map(p => (
              <li key={p.title}>
                <a
                  href="#"
                  onClick={() => setOpen(null)}
                  className="block rounded-xl border border-transparent p-3 hover:border-border hover:bg-muted/60"
                >
                  <ThumbSvg variant={p.svg} />
                  <div className="mt-2 text-sm font-medium text-popover-foreground">{p.title}</div>
                  <div className="text-xs text-muted-foreground">{p.desc}</div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {open === 'components' && (
        <div className="absolute inset-x-0 top-full z-40 hidden border-b border-border bg-popover text-popover-foreground shadow-xl @md:block">
          <ul className="mx-auto grid max-w-6xl grid-cols-3 gap-3 p-4">
            {components.map(p => (
              <li key={p.title}>
                <a
                  href="#"
                  onClick={() => setOpen(null)}
                  className="block rounded-xl border border-transparent p-3 hover:border-border hover:bg-muted/60"
                >
                  <ThumbSvg variant={p.svg} />
                  <div className="mt-2 text-sm font-medium text-popover-foreground">{p.title}</div>
                  <div className="text-xs text-muted-foreground">{p.desc}</div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {open === 'mobile' && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-4 text-popover-foreground shadow-xl @md:hidden">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Pages</p>
          <div className="mb-4 grid grid-cols-1 gap-2">
            {pages.map(p => (
              <a
                key={p.title}
                href="#"
                className="flex items-center gap-3 rounded-lg border border-border p-2 hover:bg-muted"
              >
                <div className="w-20 shrink-0">
                  <ThumbSvg variant={p.svg} />
                </div>
                <div>
                  <div className="text-sm font-medium">{p.title}</div>
                  <div className="text-xs text-muted-foreground">{p.desc}</div>
                </div>
              </a>
            ))}
          </div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Composants</p>
          <div className="grid grid-cols-1 gap-2">
            {components.map(p => (
              <a
                key={p.title}
                href="#"
                className="flex items-center gap-3 rounded-lg border border-border p-2 hover:bg-muted"
              >
                <div className="w-20 shrink-0">
                  <ThumbSvg variant={p.svg} />
                </div>
                <div>
                  <div className="text-sm font-medium">{p.title}</div>
                  <div className="text-xs text-muted-foreground">{p.desc}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}