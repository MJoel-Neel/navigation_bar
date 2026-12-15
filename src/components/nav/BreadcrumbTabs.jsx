import { useState } from 'react'

const tabs = ['Aperçu', 'Activité', 'Paramètres', 'Membres']

export default function BreadcrumbTabs() {
  const [active, setActive] = useState('Aperçu')

  return (
    <div className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground shadow-sm">
      <nav aria-label="Fil d’Ariane" className="mx-auto max-w-6xl px-4 pt-4">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <li>
            <a href="#" className="hover:text-foreground">
              Accueil
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <a href="#" className="hover:text-foreground">
              Projets
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-foreground">
            Projet Alpha
          </li>
        </ol>
      </nav>
      <nav aria-label="Onglets" className="mx-auto mt-3 max-w-6xl px-4">
        <ul role="tablist" className="flex gap-1 overflow-x-auto border-b border-border">
          {tabs.map(t => (
            <li key={t} className="shrink-0">
              <button
                type="button"
                role="tab"
                aria-selected={active === t}
                onClick={() => setActive(t)}
                className={`-mb-px whitespace-nowrap border-b-2 px-4 py-2.5 text-sm transition-colors ${
                  active === t
                    ? 'border-primary font-medium text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {t}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}