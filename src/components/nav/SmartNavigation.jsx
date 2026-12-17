import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Sparkles } from 'lucide-react'

const sections = [
  { id: 'intro', label: 'Introduction' },
  { id: 'features', label: 'Fonctionnalités' },
  { id: 'pricing', label: 'Tarifs' },
  { id: 'faq', label: 'FAQ' },
]

export default function SmartNavigation({ children }) {
  const [active, setActive] = useState('intro')
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-56 shrink-0 border-r border-border bg-card p-3 @lg:block">
        <div className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          <Sparkles className="h-3 w-3 text-primary" /> Smart
        </div>
        <nav aria-label="Smart navigation">
          <ul className="space-y-1">
            {sections.map(s => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => setActive(s.id)}
                  aria-current={active === s.id ? 'page' : undefined}
                  className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm ${
                    active === s.id ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${active === s.id ? 'bg-primary' : 'bg-border'}`} aria-hidden="true" />
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}