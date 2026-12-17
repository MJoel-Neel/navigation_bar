import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

const sections = [
  {
    id: 'product', label: 'Produit',
    groups: [
      { label: 'Plateforme', items: ['Vue d’ensemble', 'Fonctionnalités', 'Intégrations'] },
      { label: 'Sécurité', items: ['Certifications', 'Chiffrement', 'SSO'] },
    ],
  },
  {
    id: 'solutions', label: 'Solutions',
    groups: [
      { label: 'Par taille', items: ['Startups', 'PME', 'Entreprises'] },
      { label: 'Par secteur', items: ['Finance', 'Santé', 'Éducation'] },
    ],
  },
  { id: 'pricing', label: 'Tarifs' },
  { id: 'docs', label: 'Docs' },
]

export default function ProgressiveDisclosureNavigation() {
  const [open, setOpen] = useState(null)
  const [expanded, setExpanded] = useState({})
  function toggle(groupKey) { setExpanded(e => ({ ...e, [groupKey]: !e[groupKey] })) }
  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation à divulgation progressive">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Progressive
        </a>
        <ul className="hidden items-center gap-1 @lg:flex">
          {sections.map(s => (
            <li key={s.id} className="relative">
              {s.groups ? (
                <>
                  <button type="button" aria-expanded={open === s.id} onClick={() => setOpen(open === s.id ? null : s.id)}
                    className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                    {s.label} <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  {open === s.id && (
                    <div className="absolute left-0 top-full z-40 mt-1 w-72 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-xl">
                      {s.groups.map(g => {
                        const key = `${s.id}:${g.label}`
                        const isOpen = !!expanded[key]
                        return (
                          <div key={g.label} className="mb-1 last:mb-0">
                            <button type="button" aria-expanded={isOpen} onClick={() => toggle(key)}
                              className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium hover:bg-muted">
                              {g.label}
                              <ChevronRight className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                            </button>
                            {isOpen && (
                              <ul className="mt-0.5 space-y-0.5 pl-2">
                                {g.items.map(i => (
                                  <li key={i}><a href="#" onClick={() => setOpen(null)} className="block rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{i}</a></li>
                                ))}
                              </ul>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </>
              ) : (
                <a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{s.label}</a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}