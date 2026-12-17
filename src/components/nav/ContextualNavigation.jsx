import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { BookOpen, Code, FileText, LifeBuoy, Settings, Terminal } from 'lucide-react'

const contexts = {
  dev: {
    label: 'Développement',
    tabs: [
      { label: 'Docs', icon: BookOpen },
      { label: 'API', icon: Code },
      { label: 'CLI', icon: Terminal },
      { label: 'Guide', icon: FileText },
    ],
  },
  support: {
    label: 'Support',
    tabs: [
      { label: 'FAQ', icon: LifeBuoy },
      { label: 'Tickets', icon: FileText },
      { label: 'Contact', icon: Settings },
    ],
  },
}

export default function ContextualNavigation({ children }) {
  const [context, setContext] = useState('dev')
  const [tab, setTab] = useState(0)
  const current = contexts[context]

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-background text-foreground">
      <header className="shrink-0 border-b border-border bg-card">
        <div className="flex h-14 items-center gap-2 px-4">
          <span className="text-sm font-semibold">Contextuel</span>
          <span className="text-[11px] text-muted-foreground">·</span>
          <select
            value={context}
            onChange={e => { setContext(e.target.value); setTab(0) }}
            aria-label="Changer de contexte"
            className="rounded-md border border-border bg-background px-2 py-1 text-xs"
          >
            <option value="dev">Mode développement</option>
            <option value="support">Mode support</option>
          </select>
        </div>
        <div className="flex items-center gap-1 overflow-x-auto px-4">
          {current.tabs.map((t, i) => {
            const Icon = t.icon
            return (
              <button
                key={t.label}
                type="button"
                onClick={() => setTab(i)}
                aria-current={tab === i ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm transition-colors ${
                  tab === i ? 'border-primary font-medium text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {t.label}
              </button>
            )
          })}
        </div>
      </header>
      <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
    </div>
  )
}