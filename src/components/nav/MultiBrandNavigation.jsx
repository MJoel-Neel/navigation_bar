import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

const brands = [
  { id: 'atelier', name: 'Atelier', tagline: 'Design studio', tone: 'bg-primary text-primary-foreground' },
  { id: 'forge', name: 'Forge', tagline: 'Dev tools', tone: 'bg-accent text-accent-foreground' },
  { id: 'lumen', name: 'Lumen', tagline: 'Analytics', tone: 'bg-muted text-foreground' },
]

export default function MultiBrandNavigation() {
  const [brand, setBrand] = useState('atelier')
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    const onClick = e => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  const current = brands.find(b => b.id === brand)
  return (
    <header ref={ref} className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation multi-marque">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <div className="relative" ref={ref}>
          <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-2.5 py-1.5 hover:bg-muted">
            <span className={`flex h-7 w-7 items-center justify-center rounded-md text-[11px] font-bold ${current.tone}`}>{current.name[0]}</span>
            <span className="hidden text-left @md:block">
              <span className="block text-sm font-semibold leading-tight">{current.name}</span>
              <span className="block text-[10px] text-muted-foreground">{current.tagline}</span>
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
          {open && (
            <ul role="listbox" className="absolute left-0 top-full z-40 mt-1 w-64 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
              {brands.map(b => (
                <li key={b.id}>
                  <button type="button" role="option" aria-selected={brand === b.id} onClick={() => { setBrand(b.id); setOpen(false) }}
                    className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left ${brand === b.id ? 'bg-primary/10' : 'hover:bg-muted'}`}>
                    <span className={`flex h-8 w-8 items-center justify-center rounded-md text-[11px] font-bold ${b.tone}`}>{b.name[0]}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{b.name}</span>
                      <span className="block truncate text-[11px] text-muted-foreground">{b.tagline}</span>
                    </span>
                    {brand === b.id && <Check className="h-4 w-4 text-primary" />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            {['Produits', 'Services', 'Réalisations', 'Contact'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>
        <a href="#" className="rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Contact</a>
      </div>
    </header>
  )
}