import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FolderKanban, Home, Menu, PanelLeftClose, PanelLeftOpen, Settings, Users, X } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function ResponsiveSidebar({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  return (
    <div className="relative flex h-full w-full overflow-hidden bg-background text-foreground">
      {/* Sidebar desktop / tablette */}
      <aside
        className={`hidden shrink-0 flex-col border-r border-border bg-card transition-all duration-200 @md:flex ${
          collapsed ? 'w-14' : 'w-14 @lg:w-56'
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-3">
          {!collapsed && <span className="hidden text-sm font-semibold @lg:inline">Sidebar</span>}
          <button type="button" onClick={() => setCollapsed(c => !c)} aria-label={collapsed ? 'Déplier' : 'Replier'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </div>
        <ul className="space-y-1 p-2">
          {items.map((it, i) => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button type="button" title={it.label} aria-current={i === 0 ? 'page' : undefined}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm ${i === 0 ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span className="hidden truncate @lg:inline">{it.label}</span>}
                </button>
              </li>
            )
          })}
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border bg-card px-4 @md:hidden">
          <button type="button" aria-label="Ouvrir le menu" onClick={() => setDrawerOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted">
            <Menu className="h-4 w-4" />
          </button>
          <span className="text-sm font-semibold">Responsive Sidebar</span>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
      {drawerOpen && (
        <>
          <div className="absolute inset-0 z-40 bg-background/60 backdrop-blur-sm @md:hidden" onClick={() => setDrawerOpen(false)} aria-hidden="true" />
          <aside className="absolute inset-y-0 left-0 z-50 flex w-64 flex-col bg-card shadow-2xl @md:hidden">
            <div className="flex h-14 items-center justify-between border-b border-border px-4">
              <span className="text-sm font-semibold">Menu</span>
              <button type="button" aria-label="Fermer" onClick={() => setDrawerOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-muted">
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="space-y-1 p-2">
              {items.map((it, i) => {
                const Icon = it.icon
                return (
                  <li key={it.label}>
                    <button type="button" onClick={() => setDrawerOpen(false)} aria-current={i === 0 ? 'page' : undefined}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${i === 0 ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                      <Icon className="h-4 w-4" /> {it.label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </aside>
        </>
      )}
    </div>
  )
}