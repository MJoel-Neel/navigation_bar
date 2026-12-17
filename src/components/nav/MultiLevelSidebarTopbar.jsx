import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { ChevronRight, File, Folder, FolderOpen, Home } from 'lucide-react'

const tree = [
  {
    id: 'root', label: 'NavKit', icon: Home,
    children: [
      {
        id: 'components', label: 'components', icon: Folder,
        children: [
          {
            id: 'navbars', label: 'navbars', icon: Folder,
            children: [
              { id: 'minimal', label: 'MinimalNavbar.jsx', icon: File },
              { id: 'dark', label: 'DarkNavbar.jsx', icon: File },
            ],
          },
          {
            id: 'headers', label: 'headers', icon: Folder,
            children: [{ id: 'standard', label: 'StandardHeader.jsx', icon: File }],
          },
        ],
      },
      {
        id: 'pages', label: 'pages', icon: Folder,
        children: [{ id: 'home', label: 'Home.jsx', icon: File }],
      },
    ],
  },
]

function Node({ node, depth = 0 }) {
  const [open, setOpen] = useState(depth < 1)
  const hasChildren = !!node.children?.length
  const IconComp = hasChildren && open ? FolderOpen : node.icon
  return (
    <li>
      <button
        type="button"
        aria-expanded={hasChildren ? open : undefined}
        onClick={() => hasChildren && setOpen(o => !o)}
        className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-sm ${
          depth === 0 ? 'font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        }`}
        style={{ paddingLeft: `${8 + depth * 12}px` }}
      >
        {hasChildren ? <ChevronRight className={`h-3 w-3 shrink-0 transition-transform ${open ? 'rotate-90' : ''}`}/> : <span className="w-3 shrink-0"/>}
        <IconComp className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{node.label}</span>
      </button>
      {hasChildren && open && <ul>{node.children.map(c => <Node key={c.id} node={c} depth={depth + 1}/>)}</ul>}
    </li>
  )
}

export default function MultiLevelSidebarTopbar({ children }) {
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-56 shrink-0 flex-col border-r border-border bg-card @md:flex">
        <div className="flex h-12 items-center gap-2 border-b border-border px-3 text-sm font-semibold">
          <span className="h-5 w-5 rounded bg-primary" aria-hidden="true"/>Explorer
        </div>
        <nav aria-label="Arborescence" className="min-h-0 flex-1 overflow-y-auto p-2">
          <ul>{tree.map(n => <Node key={n.id} node={n}/>)}</ul>
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium">Multi-level</span>
            <span className="text-[11px] text-muted-foreground">· nav + topbar</span>
          </div>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">JD</span>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}