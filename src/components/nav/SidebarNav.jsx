import { useState } from 'react'

const items = [
  { label: 'Tableau de bord', icon: '▦' },
  { label: 'Projets', icon: '◈' },
  { label: 'Équipe', icon: '◉' },
  { label: 'Paramètres', icon: '⚙' },
]

export default function SidebarNav() {
  const [collapsed, setCollapsed] = useState(false)
  const [active, setActive] = useState('Tableau de bord')
  return (
    <aside aria-label="Barre latérale" className={`bg-slate-900 text-slate-200 min-h-[400px] ${collapsed ? 'w-16' : 'w-56'} transition-all`}>
      <div className="p-4 flex items-center justify-between">
        {!collapsed && <span className="font-semibold text-white">Workspace</span>}
        <button type="button" onClick={() => setCollapsed(c => !c)} aria-label="Réduire la barre latérale"
          className="p-1.5 rounded hover:bg-white/10 text-slate-300">
          {collapsed ? '»' : '«'}
        </button>
      </div>
      <nav aria-label="Navigation latérale">
        <ul className="px-2 space-y-1">
          {items.map(it => (
            <li key={it.label}>
              <button type="button" onClick={() => setActive(it.label)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${active === it.label ? 'bg-white/10 text-white' : 'hover:bg-white/5'}`}>
                <span aria-hidden="true">{it.icon}</span>
                {!collapsed && <span>{it.label}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}