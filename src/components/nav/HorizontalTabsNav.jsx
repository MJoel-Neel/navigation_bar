import { useState } from 'react'
import { X } from 'lucide-react'

const initialTabs = ['Accueil', 'Projets', 'Équipe', 'Paramètres', 'Facturation']

export default function HorizontalTabsNav() {
  const [tabs, setTabs] = useState(initialTabs)
  const [active, setActive] = useState('Accueil')
  function closeTab(t) {
    setTabs(prev => {
      const next = prev.filter(x => x !== t)
      if (active === t && next.length) {
        const idx = prev.indexOf(t)
        setActive(next[Math.max(0, idx - 1)])
      }
      return next
    })
  }
  return (
    <nav aria-label="Onglets horizontaux" className="@container w-full border-b border-border bg-card text-card-foreground">
      <div className="flex items-stretch overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden">
        {tabs.map(t => (
          <div key={t} className={`group flex shrink-0 items-center border-r border-border ${active === t ? 'bg-background' : ''}`}>
            <button type="button" onClick={() => setActive(t)} aria-current={active === t ? 'page' : undefined}
              className={`h-12 whitespace-nowrap px-4 text-sm ${active === t ? 'font-medium text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
              {t}
            </button>
            {tabs.length > 1 && (
              <button type="button" aria-label={`Fermer ${t}`} onClick={() => closeTab(t)}
                className="mr-2 rounded p-1 text-muted-foreground opacity-0 group-hover:opacity-100 hover:bg-muted hover:text-foreground">
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        ))}
      </div>
    </nav>
  )
}