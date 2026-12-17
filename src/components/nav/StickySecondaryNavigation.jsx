import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Bell, FolderKanban, Home, Search, Settings, Users } from 'lucide-react'

const primary = ['Accueil', 'Projets', 'Équipe']
const secondary = ['Vue d’ensemble', 'Activité', 'Fichiers', 'Paramètres']

export default function StickySecondaryNavigation({ children }) {
  const [active, setActive] = useState('Accueil')
  const [secActive, setSecActive] = useState('Vue d’ensemble')
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-background text-foreground">
      <header className="shrink-0 border-b border-border bg-card">
        <div className="flex h-14 items-center gap-3 px-4">
          <a href="#" className="flex items-center gap-2 text-sm font-semibold">
            <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Sticky2
          </a>
          <nav aria-label="Navigation principale" className="hidden @lg:flex">
            <ul className="flex items-center gap-0.5">
              {primary.map(l => (
                <li key={l}>
                  <button type="button" onClick={() => setActive(l)} aria-current={active === l ? 'page' : undefined}
                    className={`rounded-md px-3 py-1.5 text-sm ${active === l ? 'bg-primary/10 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <button type="button" aria-label="Rechercher" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Search className="h-4 w-4" /></button>
            <button type="button" aria-label="Notifications" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Bell className="h-4 w-4" /></button>
          </div>
        </div>
      </header>
      <nav aria-label="Navigation secondaire" className="sticky top-0 z-20 shrink-0 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex items-center gap-0.5 overflow-x-auto px-4">
          {secondary.map(s => (
            <button key={s} type="button" onClick={() => setSecActive(s)} aria-current={secActive === s ? 'page' : undefined}
              className={`whitespace-nowrap border-b-2 px-3 py-2.5 text-sm transition-colors ${secActive === s ? 'border-primary font-medium text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>
              {s}
            </button>
          ))}
        </div>
      </nav>
      <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
    </div>
  )
}