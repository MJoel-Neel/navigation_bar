import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { BookOpen, Code, FileQuestion, GraduationCap, LifeBuoy, MessageSquare, Video } from 'lucide-react'

const resources = [
  { id: 'docs', label: 'Documentation', icon: BookOpen, items: ['Guide de démarrage', 'Concepts', 'Tutoriels'] },
  { id: 'api', label: 'API Reference', icon: Code, items: ['Endpoints', 'Auth', 'Webhooks', 'SDK'] },
  { id: 'guides', label: 'Guides', icon: GraduationCap, items: ['Best practices', 'Migration', 'Cas d’usage'] },
  { id: 'tutorials', label: 'Tutoriels vidéo', icon: Video, items: ['Introduction', 'Avancé'] },
  { id: 'faq', label: 'FAQ', icon: FileQuestion, items: ['Populaire', 'Technique'] },
  { id: 'support', label: 'Support', icon: LifeBuoy, items: ['Contacter', 'Statut'] },
  { id: 'community', label: 'Communauté', icon: MessageSquare, items: ['Discord', 'Forum'] },
]

export default function ResourceNavigation({ children }) {
  const [active, setActive] = useState('docs')
  const current = resources.find(r => r.id === active)
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="flex w-14 shrink-0 flex-col border-r border-border bg-card py-3 @lg:w-56 @lg:px-2">
        <div className="mb-2 flex h-9 items-center justify-center gap-2 text-sm font-semibold @lg:justify-start @lg:px-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-[11px] font-bold text-primary-foreground">R</span>
          <span className="hidden @lg:inline">Ressources</span>
        </div>
        <ul className="w-full space-y-0.5">
          {resources.map(r => {
            const Icon = r.icon
            return (
              <li key={r.id}>
                <button
                  type="button"
                  title={r.label}
                  aria-label={r.label}
                  onClick={() => setActive(r.id)}
                  aria-current={active === r.id ? 'page' : undefined}
                  className={`flex w-full items-center justify-center gap-2 rounded-lg px-2 py-2 text-sm @lg:justify-start ${
                    active === r.id ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="hidden truncate @lg:inline">{r.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="shrink-0 border-b border-border bg-card px-4 py-3">
          <div className="text-sm font-semibold">{current?.label}</div>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}