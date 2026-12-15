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
    <aside aria-label="Barre latérale" className={`bg-[#190b10] border-r border-rose-900/40 text-rose-100 min-h-[420px] transition-all duration-200 ${collapsed ? 'w-16' : 'w-56'}`}>
      <div className="p-4 flex items-center justify-between border-b border-rose-900/30">
        {!collapsed && <span className="font-semibold text-white text-sm">Workspace</span>}
        <button
          type="button"
          onClick={() => setCollapsed(c => !c)}
          aria-label="Réduire la barre latérale"
          className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-300"
        >
          {collapsed ? '»' : '«'}
        </button>
      </div>
      <nav aria-label="Navigation latérale" className="p-2">
        <ul className="space-y-1">
          {items.map(it => (
            <li key={it.label}>
              <button
                type="button"
                onClick={() => setActive(it.label)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  active === it.label ? 'bg-rose-500/20 text-white font-medium border border-rose-500/30' : 'text-rose-200/70 hover:bg-rose-500/10 hover:text-white'
                }`}
              >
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