import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { BookOpen, Briefcase, Code, FileText, FolderKanban, Home, LifeBuoy, Settings, ShoppingBag, Users } from 'lucide-react'

const contexts = {
  marketing: {
    label: 'Marketing', icon: Briefcase,
    items: [
      { label: 'Campagnes', icon: Briefcase },
      { label: 'Landing pages', icon: FileText },
      { label: 'Analytics', icon: Code },
      { label: 'Contenus', icon: BookOpen },
    ],
  },
  ecommerce: {
    label: 'E-commerce', icon: ShoppingBag,
    items: [
      { label: 'Produits', icon: ShoppingBag },
      { label: 'Commandes', icon: FileText },
      { label: 'Clients', icon: Users },
      { label: 'Support', icon: LifeBuoy },
    ],
  },
  support: {
    label: 'Support', icon: LifeBuoy,
    items: [
      { label: 'Tickets', icon: FileText },
      { label: 'Base de connaissances', icon: BookOpen },
      { label: 'Escalades', icon: Users },
      { label: 'Paramètres', icon: Settings },
    ],
  },
}

export default function ContextSensitiveNavigation({ children }) {
  const [context, setContext] = useState('marketing')
  const [active, setActive] = useState('Campagnes')
  const current = contexts[context]
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-56 shrink-0 flex-col border-r border-border bg-card @lg:flex">
        <div className="border-b border-border p-3">
          <select value={context} onChange={e => { setContext(e.target.value); setActive(contexts[e.target.value].items[0].label) }}
            aria-label="Changer de contexte" className="w-full rounded-lg border border-border bg-background px-2 py-1.5 text-sm">
            {Object.entries(contexts).map(([id, c]) => (
              <option key={id} value={id}>{c.label}</option>
            ))}
          </select>
        </div>
        <nav aria-label="Navigation contextuelle" className="min-h-0 flex-1 overflow-y-auto p-2">
          <ul className="space-y-1">
            {current.items.map(it => {
              const Icon = it.icon
              const isActive = active === it.label
              return (
                <li key={it.label}>
                  <button type="button" onClick={() => setActive(it.label)} aria-current={isActive ? 'page' : undefined}
                    className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm ${isActive ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                    <Icon className="h-4 w-4 shrink-0" /> {it.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border bg-card px-4 text-sm">
          <span className="text-muted-foreground">{current.label}</span>
          <span className="text-muted-foreground">/</span>
          <span className="font-medium">{active}</span>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}