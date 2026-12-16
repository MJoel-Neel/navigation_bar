import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Home, LayoutDashboard, Settings, Users } from 'lucide-react'

const tabs = [
  { label: 'Vue d’ensemble', icon: Home },
  { label: 'Activité', icon: LayoutDashboard },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function VerticalTabNavigation({ children }) {
  const [active, setActive] = useState('Vue d’ensemble')
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <div role="tablist" aria-label="Onglets verticaux" className="flex w-14 shrink-0 flex-col border-r border-border bg-card py-2 @lg:w-52">
        {tabs.map(t => {
          const Icon = t.icon
          const isActive = active === t.label
          return (
            <button key={t.label} type="button" role="tab" aria-selected={isActive} title={t.label} onClick={() => setActive(t.label)}
              className={`flex items-center justify-center gap-3 border-l-2 px-3 py-3 text-left text-sm @lg:justify-start ${isActive ? 'border-primary bg-primary/10 font-medium text-foreground' : 'border-transparent text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
              <Icon className="h-4 w-4 shrink-0" />
              <span className="hidden truncate @lg:inline">{t.label}</span>
            </button>
          )
        })}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="border-b border-border bg-card px-4 py-3 text-sm font-semibold">{active}</div>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}