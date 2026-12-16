import { useState } from 'react'
import { ChevronRight, Folder, Layers, Package, Settings, Terminal } from 'lucide-react'

const tree = [
  {
    id: 'components',
    icon: Layers,
    label: 'Composants',
    children: [
      {
        id: 'navbars',
        label: 'Navbars',
        children: ['Top Navbar', 'Floating Navbar', 'Pill Navbar'],
      },
      {
        id: 'headers',
        label: 'Headers',
        children: ['Standard', 'Double-row', 'Centered Logo'],
      },
      { id: 'sidebars', label: 'Sidebars', children: ['Left', 'Right', 'Dual'] },
    ],
  },
  {
    id: 'projects',
    icon: Folder,
    label: 'Projets',
    children: [
      { id: 'navkit', label: 'NavKit', children: ['Design', 'Développement'] },
      { id: 'docs', label: 'Documentation', children: ['Guide', 'API'] },
    ],
  },
  { id: 'packages', icon: Package, label: 'Paquets' },
  { id: 'terminal', icon: Terminal, label: 'Terminal' },
  { id: 'settings', icon: Settings, label: 'Paramètres' },
]

function Node({ node, depth = 0 }) {
  const [open, setOpen] = useState(depth === 0 && node.children)
  const Icon = node.icon
  const hasChildren = node.children && node.children.length > 0

  return (
    <li>
      <button
        type="button"
        aria-expanded={hasChildren ? open : undefined}
        onClick={() => hasChildren && setOpen(o => !o)}
        className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors ${
          depth === 0
            ? 'font-medium text-foreground hover:bg-muted'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        }`}
        style={{ paddingLeft: `${8 + depth * 14}px` }}
      >
        {hasChildren ? (
          <ChevronRight className={`h-3.5 w-3.5 shrink-0 transition-transform ${open ? 'rotate-90' : ''}`} />
        ) : (
          <span className="w-3.5 shrink-0" aria-hidden="true" />
        )}
        {Icon && depth === 0 && <Icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />}
        <span className="truncate">{node.label}</span>
      </button>
      {hasChildren && open && (
        <ul className="space-y-0.5">
          {node.children.map(c => (
            <Node key={c.id} node={c} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  )
}

export default function NestedNavigation() {
  return (
    <aside aria-label="Navigation imbriquée" className="flex h-full w-64 shrink-0 flex-col border-r border-border bg-card text-card-foreground">
      <div className="flex h-14 items-center gap-2 border-b border-border px-4 text-sm font-semibold">
        <Layers className="h-4 w-4 text-primary" /> Explorer
      </div>
      <nav className="min-h-0 flex-1 overflow-y-auto p-2">
        <ul className="space-y-0.5">
          {tree.map(n => <Node key={n.id} node={n} />)}
        </ul>
      </nav>
    </aside>
  )
}