import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown, FolderKanban, Menu, Plus, SquareTerminal, X } from 'lucide-react'

const workspaces = [
  { id: 'acme', name: 'Acme Inc.', initials: 'AC', tone: 'bg-primary text-primary-foreground' },
  { id: 'globex', name: 'Globex', initials: 'GL', tone: 'bg-accent text-accent-foreground' },
  { id: 'personal', name: 'Espace personnel', initials: 'JP', tone: 'bg-muted text-foreground' },
]
const projects = [
  { id: 'nav', name: 'NavKit', emoji: '◆' },
  { id: 'docs', name: 'Documentation', emoji: '◇' },
  { id: 'marketing', name: 'Marketing', emoji: '◇' },
]

export default function WorkspaceHeader() {
  const [open, setOpen] = useState(false)
  const [panel, setPanel] = useState(null) // 'ws' | 'project' | null
  const [ws, setWs] = useState('acme')
  const [project, setProject] = useState('nav')
  const menuId = useId()
  const ref = useRef(null)

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') { setOpen(false); setPanel(null) } }
    function onClick(e) { if (ref.current && !ref.current.contains(e.target)) setPanel(null) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])

  const currentWs = workspaces.find(w => w.id === ws)
  const currentProject = projects.find(p => p.id === project)

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête d’espace de travail">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4" ref={ref}>
        {/* Workspace switcher */}
        <div className="relative">
          <button type="button" aria-haspopup="listbox" aria-expanded={panel === 'ws'} aria-label={`Espace : ${currentWs.name}. Changer.`} onClick={() => setPanel(p => p === 'ws' ? null : 'ws')} className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-background px-2 hover:bg-muted">
            <span className={`flex h-7 w-7 items-center justify-center rounded-md text-[11px] font-semibold ${currentWs.tone}`}>{currentWs.initials}</span>
            <span className="hidden max-w-27.5 truncate text-sm font-medium @md:inline">{currentWs.name}</span>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          </button>
          {panel === 'ws' && (
            <ul role="listbox" className="absolute left-0 top-full z-40 mt-1 w-64 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
              <li className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Espaces</li>
              {workspaces.map(w => (
                <li key={w.id}>
                  <button type="button" role="option" aria-selected={ws === w.id} onClick={() => { setWs(w.id); setPanel(null) }} className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm ${ws === w.id ? 'bg-primary/10' : 'hover:bg-muted'}`}>
                    <span className={`flex h-7 w-7 items-center justify-center rounded-md text-[11px] font-semibold ${w.tone}`}>{w.initials}</span>
                    <span className="flex-1 truncate">{w.name}</span>
                    {ws === w.id && <Check className="h-3.5 w-3.5 text-primary" />}
                  </button>
                </li>
              ))}
              <li className="mt-1 border-t border-border pt-1">
                <button type="button" className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                  <Plus className="h-3.5 w-3.5" /> Nouvel espace
                </button>
              </li>
            </ul>
          )}
        </div>

        <span className="text-muted-foreground" aria-hidden="true">/</span>

        {/* Project switcher */}
        <div className="relative">
          <button type="button" aria-haspopup="listbox" aria-expanded={panel === 'project'} aria-label={`Projet : ${currentProject.name}. Changer.`} onClick={() => setPanel(p => p === 'project' ? null : 'project')} className="inline-flex h-10 items-center gap-2 rounded-lg px-2 text-sm hover:bg-muted">
            <FolderKanban className="h-4 w-4 text-muted-foreground" />
            <span className="max-w-30 truncate font-medium">{currentProject.name}</span>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          </button>
          {panel === 'project' && (
            <ul role="listbox" className="absolute left-0 top-full z-40 mt-1 w-60 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
              {projects.map(p => (
                <li key={p.id}>
                  <button type="button" role="option" aria-selected={project === p.id} onClick={() => { setProject(p.id); setPanel(null) }} className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm ${project === p.id ? 'bg-primary/10' : 'hover:bg-muted'}`}>
                    <span className="w-4 text-center text-muted-foreground" aria-hidden="true">{p.emoji}</span>
                    <span className="flex-1 truncate">{p.name}</span>
                    {project === p.id && <Check className="h-3.5 w-3.5 text-primary" />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Navigation principale" className="ml-auto hidden @xl:flex">
          <ul className="flex items-center gap-1">
            <li><a href="#" className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><SquareTerminal className="h-3.5 w-3.5" /> Terminal</a></li>
            {['Tâches', 'Docs', 'Déploiements'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>

        <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @xl:hidden">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @xl:hidden">
          <ul className="space-y-1">
            {['Terminal', 'Tâches', 'Docs', 'Déploiements'].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}