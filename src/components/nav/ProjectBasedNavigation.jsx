import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Bookmark, Calendar, CheckSquare, FileText, FolderKanban, MessageSquare, Settings } from 'lucide-react'

const projects = [
  { id: 'navkit', name: 'NavKit', emoji: '◆', color: 'bg-primary/20 text-primary' },
  { id: 'marketing', name: 'Marketing', emoji: '◇', color: 'bg-accent/20 text-accent' },
  { id: 'docs', name: 'Documentation', emoji: '◇', color: 'bg-muted text-foreground' },
]
const tabs = [
  { label: 'Tableau', icon: FolderKanban },
  { label: 'Tâches', icon: CheckSquare },
  { label: 'Calendrier', icon: Calendar },
  { label: 'Documents', icon: FileText },
  { label: 'Discussions', icon: MessageSquare },
  { label: 'Favoris', icon: Bookmark },
  { label: 'Paramètres', icon: Settings },
]

export default function ProjectBasedNavigation({ children }) {
  const [project, setProject] = useState('navkit')
  const [tab, setTab] = useState(0)
  const current = projects.find(p => p.id === project)
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-52 shrink-0 flex-col border-r border-border bg-card p-3 @lg:flex">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Projets</div>
        <ul className="space-y-1">
          {projects.map(p => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => setProject(p.id)}
                aria-current={project === p.id ? 'page' : undefined}
                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm ${
                  project === p.id ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <span className={`flex h-6 w-6 items-center justify-center rounded ${p.color}`}>{p.emoji}</span>
                <span className="truncate">{p.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="shrink-0 border-b border-border bg-card">
          <div className="flex h-14 items-center gap-2 px-4">
            <span className={`flex h-6 w-6 items-center justify-center rounded ${current?.color}`}>{current?.emoji}</span>
            <span className="text-sm font-semibold">{current?.name}</span>
          </div>
          <div className="flex items-center gap-0.5 overflow-x-auto px-4">
            {tabs.map((t, i) => {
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
    </div>
  )
}