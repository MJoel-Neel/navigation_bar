import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FolderKanban, Home, Settings, Users } from 'lucide-react'

const navItems = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function SidebarBottomNavigation({ children }) {
  const [active, setActive] = useState('Accueil')
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-56 shrink-0 flex-col border-r border-border bg-card @lg:flex">
        <div className="flex h-14 items-center gap-2 border-b border-border px-4 text-sm font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" />Side+Bottom
        </div>
        <ul className="space-y-1 p-2">
          {navItems.map(it => {
            const Icon = it.icon
            const isActive = it.label === active
            return (
              <li key={it.label}>
                <button
                  type="button"
                  onClick={() => setActive(it.label)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm ${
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
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
        <nav aria-label="Navigation mobile" className="shrink-0 border-t border-border bg-card @lg:hidden">
          <ul className="mx-auto grid max-w-md grid-cols-4">
            {navItems.map(it => {
              const Icon = it.icon
              const isActive = it.label === active
              return (
                <li key={it.label}>
                  <button
                    type="button"
                    onClick={() => setActive(it.label)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex w-full flex-col items-center gap-0.5 py-2.5 text-[11px] ${
                      isActive ? 'font-medium text-primary' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4" /> {it.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </div>
  )
}