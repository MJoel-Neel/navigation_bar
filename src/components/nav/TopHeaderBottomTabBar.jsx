import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Bell, Home, Search, Settings, User } from 'lucide-react'

const tabs = [
  { label: 'Accueil', icon: Home },
  { label: 'Recherche', icon: Search },
  { label: 'Profil', icon: User },
  { label: 'Paramètres', icon: Settings },
]

export default function TopHeaderBottomTabBar({ children }) {
  const [active, setActive] = useState('Accueil')

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-background text-foreground">
      <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4">
        <a href="#" className="flex items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Mobile
        </a>
        <button type="button" aria-label="Notifications" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
          <Bell className="h-4 w-4" />
        </button>
      </header>

      <ScrollArea className="min-h-0 flex-1">
        <div>{children}</div>
      </ScrollArea>

      <nav aria-label="Navigation mobile" className="shrink-0 border-t border-border bg-card/95 backdrop-blur">
        <ul className="mx-auto grid max-w-md grid-cols-4">
          {tabs.map(t => {
            const Icon = t.icon
            const isActive = active === t.label
            return (
              <li key={t.label}>
                <button
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setActive(t.label)}
                  className={`flex w-full flex-col items-center gap-0.5 py-2.5 text-[11px] ${
                    isActive ? 'font-medium text-primary' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}