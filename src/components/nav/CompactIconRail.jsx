import { ScrollArea } from '@/components/ui/scroll-area'
import { Bell, FolderKanban, Home, Search, Settings, User, Users } from 'lucide-react'
import { useState } from 'react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Recherche', icon: Search },
  { label: 'Profil', icon: User },
]

export default function CompactIconRail({ children }) {
  const [active, setActive] = useState('Accueil')
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <nav aria-label="Rail compact" className="flex w-12 shrink-0 flex-col items-center border-r border-border bg-card py-2">
        <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-[10px] font-bold text-primary-foreground">C</span>
        <ul className="flex flex-col items-center gap-0.5">
          {items.map(it => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button type="button" title={it.label} aria-label={it.label} aria-current={active === it.label ? 'page' : undefined}
                  onClick={() => setActive(it.label)}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${active === it.label ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                  <Icon className="h-4 w-4" />
                </button>
              </li>
            )
          })}
        </ul>
        <button type="button" title="Notifications" aria-label="Notifications"
          className="mt-auto flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground">
          <Bell className="h-4 w-4" />
        </button>
      </nav>
      <div className="flex min-w-0 flex-1 flex-col">
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}