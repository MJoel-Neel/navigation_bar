import { useState } from 'react'

const segments = ['Aperçu', 'Détails', 'Historique', 'Paramètres']

export default function SegmentedNavbar() {
  const [active, setActive] = useState('Aperçu')

  return (
    <nav className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation segmentée">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Segmented
        </a>

        <div role="tablist" aria-label="Sections" className="inline-flex rounded-lg border border-border bg-muted/50 p-1">
          {segments.map(s => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={active === s}
              onClick={() => setActive(s)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                active === s
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <span className="hidden text-sm text-muted-foreground @lg:inline">
          Segment actif : <strong className="text-foreground">{active}</strong>
        </span>
      </div>
    </nav>
  )
}