import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Bell, ChevronDown, Download, Filter, Plus, Search, SortAsc } from 'lucide-react'

export default function HeaderSecondaryToolbar({ children }) {
  const [active, setActive] = useState('Tous')
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-background text-foreground">
      <header className="shrink-0 border-b border-border bg-card">
        <div className="flex h-14 items-center gap-3 px-4">
          <a href="#" className="flex items-center gap-2 font-semibold">
            <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true"/>Toolbar
          </a>
          <nav aria-label="Navigation principale" className="hidden @lg:flex">
            <ul className="flex items-center gap-1">
              {['Accueil', 'Produits', 'Clients', 'Analytics'].map((l, i) => (
                <li key={l}>
                  <a href="#" aria-current={i === 0 ? 'page' : undefined}
                    className={`rounded-md px-3 py-2 text-sm ${i === 0 ? 'bg-primary/10 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>{l}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <button type="button" aria-label="Rechercher" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Search className="h-4 w-4"/></button>
            <button type="button" aria-label="Notifications" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Bell className="h-4 w-4"/></button>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">JD</span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-border bg-muted/30 px-4 py-2">
          <div className="flex items-center gap-0.5 overflow-x-auto">
            {['Tous', 'Actifs', 'Brouillons', 'Archivés'].map(t => (
              <button
                key={t}
                type="button"
                onClick={() => setActive(t)}
                aria-current={active === t ? 'page' : undefined}
                className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs ${
                  active === t ? 'bg-background font-medium text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >{t}</button>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-0.5">
            <button type="button" className="hidden items-center gap-1 rounded-md px-2.5 py-1.5 text-xs text-muted-foreground hover:bg-background hover:text-foreground @md:inline-flex">
              <Filter className="h-3.5 w-3.5"/> Filtrer
            </button>
            <button type="button" className="hidden items-center gap-1 rounded-md px-2.5 py-1.5 text-xs text-muted-foreground hover:bg-background hover:text-foreground @md:inline-flex">
              <SortAsc className="h-3.5 w-3.5"/> Trier <ChevronDown className="h-3 w-3"/>
            </button>
            <button type="button" aria-label="Exporter" className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-background hover:text-foreground"><Download className="h-3.5 w-3.5"/></button>
            <button type="button" className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90">
              <Plus className="h-3.5 w-3.5"/> Nouveau
            </button>
          </div>
        </div>
      </header>
      <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
    </div>
  )
}