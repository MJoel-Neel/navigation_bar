import { useState } from 'react'
import { ChevronRight } from 'lucide-react'

const tabs = ['Aperçu', 'Activité', 'Fichiers', 'Paramètres', 'Membres']

export default function BreadcrumbTabsNavigation() {
  const [active, setActive] = useState('Aperçu')
  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Breadcrumb + Tabs sur une seule ligne">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
        <nav aria-label="Fil d’Ariane" className="min-w-0 shrink-0">
          <ol className="flex items-center gap-1 text-xs text-muted-foreground">
            <li><a href="#" className="hover:text-foreground">Studio</a></li>
            <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
            <li><a href="#" className="hover:text-foreground">Projets</a></li>
            <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
            <li className="truncate font-medium text-foreground">NavKit</li>
          </ol>
        </nav>
        <div className="h-6 w-px bg-border" aria-hidden="true" />
        <div role="tablist" aria-label="Sections" className="flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden">
          {tabs.map(t => (
            <button key={t} type="button" role="tab" aria-selected={active === t} onClick={() => setActive(t)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm transition-colors ${active === t ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}