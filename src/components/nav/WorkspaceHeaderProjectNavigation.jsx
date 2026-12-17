import { useEffect, useRef, useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Calendar, CheckSquare, ChevronDown, FileText, FolderKanban, Home, MessageSquare, Settings, Users } from 'lucide-react'

const workspaces = [
  { id: 'acme', name: 'Acme Inc.', initials: 'AC', tone: 'bg-primary text-primary-foreground' },
  { id: 'globex', name: 'Globex', initials: 'GL', tone: 'bg-accent text-accent-foreground' },
]
const projects = [
  { id: 'navkit', label: 'NavKit', emoji: '◆' },
  { id: 'docs', label: 'Documentation', emoji: '◇' },
  { id: 'site', label: 'Site vitrine', emoji: '◇' },
]
const projectNav = [
  { label: 'Vue d’ensemble', icon: Home },
  { label: 'Tâches', icon: CheckSquare },
  { label: 'Calendrier', icon: Calendar },
  { label: 'Fichiers', icon: FileText },
  { label: 'Discussions', icon: MessageSquare },
  { label: 'Membres', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function WorkspaceHeaderProjectNavigation({ children }) {
  const [panel, setPanel] = useState(null)
  const [ws, setWs] = useState('acme')
  const [project, setProject] = useState('navkit')
  const [active, setActive] = useState('Vue d’ensemble')
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setPanel(null)
    const onClick = e => ref.current && !ref.current.contains(e.target) && setPanel(null)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  const currentWs = workspaces.find(w => w.id === ws)
  const currentProject = projects.find(p => p.id === project)
  return (
    <div ref={ref} className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-52 shrink-0 flex-col border-r border-border bg-card @lg:flex">
        <div className="relative border-b border-border p-2">
          <button
            type="button"
            aria-expanded={panel === 'ws'}
            onClick={() => setPanel(p => p === 'ws' ? null : 'ws')}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-muted"
          >
            <span className={`flex h-7 w-7 items-center justify-center rounded-md text-[10px] font-semibold ${currentWs.tone}`}>{currentWs.initials}</span>
            <span className="min-w-0 flex-1 text-left">
              <span className="block truncate text-sm font-medium">{currentWs.name}</span>
              <span className="block text-[10px] text-muted-foreground">Espace de travail</span>
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground"/>
          </button>
          {panel === 'ws' && (
            <ul className="absolute left-2 right-2 top-full z-40 mt-1 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
              {workspaces.map(w => (
                <li key={w.id}>
                  <button
                    type="button"
                    onClick={() => { setWs(w.id); setPanel(null) }}
                    className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm ${ws === w.id ? 'bg-primary/10' : 'hover:bg-muted'}`}
                  >
                    <span className={`flex h-7 w-7 items-center justify-center rounded-md text-[10px] font-semibold ${w.tone}`}>{w.initials}</span>
                    <span className="flex-1 truncate">{w.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="relative border-b border-border p-2">
          <button
            type="button"
            aria-expanded={panel === 'project'}
            onClick={() => setPanel(p => p === 'project' ? null : 'project')}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-muted"
          >
            <FolderKanban className="h-4 w-4 text-muted-foreground" />
            <span className="flex-1 truncate text-left text-sm font-medium">{currentProject.label}</span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground"/>
          </button>
          {panel === 'project' && (
            <ul className="absolute left-2 right-2 top-full z-40 mt-1 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
              {projects.map(p => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => { setProject(p.id); setPanel(null) }}
                    className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm ${project === p.id ? 'bg-primary/10' : 'hover:bg-muted'}`}
                  >
                    <span className="w-4 text-center text-muted-foreground">{p.emoji}</span>
                    <span className="flex-1 truncate">{p.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <ul className="space-y-1 p-2">
          {projectNav.map(it => {
            const Icon = it.icon
            const isActive = active === it.label
            return (
              <li key={it.label}>
                <button
                  type="button"
                  onClick={() => setActive(it.label)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm ${
                    isActive ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" /> {it.label}
                </button>
              </li>
            )
          })}
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border bg-card px-4">
          <span className="text-sm font-medium">{currentProject.label}</span>
          <span className="text-xs text-muted-foreground">/</span>
          <span className="text-sm text-muted-foreground">{active}</span>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}