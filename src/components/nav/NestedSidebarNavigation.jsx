import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { ChevronRight, FileCode2, Folder, FolderOpen, Layers, Settings, Terminal } from 'lucide-react'

const tree = [
  {
    id: 'components', label: 'Composants', icon: Layers, children: [
      {
        id: 'nav', label: 'Navigation', children: [
          { id: 'navbars', label: 'Navbars', children: ['Top', 'Floating', 'Sticky'] },
          { id: 'headers', label: 'Headers', children: ['Standard', 'Hero', 'Mega'] },
        ]
      },
      { id: 'forms', label: 'Formulaires', children: ['Inputs', 'Selects', 'Validation'] },
      { id: 'data', label: 'Données', children: ['Tables', 'Charts'] },
    ]
  },
  { id: 'pages', label: 'Pages', icon: Folder, children: ['Accueil', 'Tarifs', 'Contact'] },
  { id: 'scripts', label: 'Scripts', icon: Terminal, children: ['build.sh', 'deploy.sh'] },
  { id: 'config', label: 'Configuration', icon: Settings, children: ['tsconfig.json', 'vite.config.js'] },
]

function Item({ node, depth = 0 }) {
  const [open, setOpen] = useState(depth === 0)
  const hasChildren = !!node.children?.length
  const Icon = node.icon || (hasChildren ? (open ? FolderOpen : Folder) : FileCode2)
  return (
    <li>
      <button
        type="button"
        aria-expanded={hasChildren ? open : undefined}
        onClick={() => hasChildren && setOpen(o => !o)}
        className={`flex w-full items-center gap-1.5 rounded-md py-1.5 pr-2 text-sm transition-colors ${
          depth === 0 ? 'font-medium text-foreground hover:bg-muted' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        }`}
        style={{ paddingLeft: `${8 + depth * 14}px` }}
      >
        {hasChildren ? (
          <ChevronRight className={`h-3.5 w-3.5 shrink-0 transition-transform ${open ? 'rotate-90' : ''}`} />
        ) : (
          <span className="w-3.5 shrink-0" aria-hidden="true" />
        )}
        <Icon className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{node.label}</span>
      </button>
      {hasChildren && open && (
        <ul>
          {node.children.map((c, idx) => (
            <Item key={typeof c === 'string' ? c : c.id} node={typeof c === 'string' ? { id: c, label: c } : c} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  )
}

export default function NestedSidebarNavigation({ children }) {
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-card @md:flex">
        <div className="flex h-14 items-center gap-2 border-b border-border px-4 text-sm font-semibold">
          <Layers className="h-4 w-4 text-primary" /> Explorateur
        </div>
        <nav aria-label="Navigation imbriquée" className="min-h-0 flex-1 overflow-y-auto p-2">
          <ul className="space-y-0.5">
            {tree.map(n => <Item key={n.id} node={n} />)}
          </ul>
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}