import { useState } from 'react'
import { ChevronDown, Compass, Home, LayoutGrid, Settings, Users } from 'lucide-react'

const sections = [
  {
    id: 'overview',
    icon: Home,
    label: 'Vue d’ensemble',
    children: ['Tableau de bord', 'Rapports', 'Alertes'],
  },
  {
    id: 'team',
    icon: Users,
    label: 'Équipe',
    children: ['Membres', 'Rôles', 'Invitations'],
  },
  {
    id: 'content',
    icon: LayoutGrid,
    label: 'Contenu',
    children: ['Pages', 'Médias', 'Modèles'],
  },
  {
    id: 'discover',
    icon: Compass,
    label: 'Découvrir',
    children: ['Guide', 'Changelog'],
  },
]

export default function AccordionNavigation() {
  const [openId, setOpenId] = useState('overview')

  return (
    <aside aria-label="Navigation en accordéon" className="flex h-full w-64 shrink-0 flex-col border-r border-border bg-card text-card-foreground">
      <div className="flex h-14 items-center gap-2 border-b border-border px-4 font-semibold">
        <Settings className="h-4 w-4 text-primary" /> Accordéon
      </div>
      <nav className="min-h-0 flex-1 overflow-y-auto p-2">
        <ul className="space-y-1">
          {sections.map(s => {
            const Icon = s.icon
            const isOpen = openId === s.id
            return (
              <li key={s.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : s.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isOpen ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {s.label}
                  </span>
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <ul className="mt-1 space-y-0.5 border-l border-border pl-3 ml-3">
                    {s.children.map(c => (
                      <li key={c}>
                        <a href="#" className="block rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{c}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}