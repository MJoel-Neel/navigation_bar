import { useState } from 'react'

const rail = [
  { id: 'dashboard', label: 'Tableau de bord', icon: '▦' },
  { id: 'projects', label: 'Projets', icon: '◈' },
  { id: 'team', label: 'Équipe', icon: '◉' },
  { id: 'settings', label: 'Paramètres', icon: '⚙' },
]
const sub = {
  dashboard: ['Vue d’ensemble', 'Rapports', 'Alertes'],
  projects: ['Tous les projets', 'Archivés', 'Modèles'],
  team: ['Membres', 'Rôles', 'Invitations'],
  settings: ['Général', 'Sécurité', 'Facturation'],
}

export default function DualSidebarNav() {
  const [active, setActive] = useState('dashboard')
  return (
    <div className="flex bg-[#190b10] border-r border-rose-900/40 min-h-[420px] text-rose-50">
      <nav aria-label="Navigation principale" className="w-14 bg-[#12070a] text-rose-200/70 flex flex-col py-3 border-r border-rose-900/30">
        <ul className="flex flex-col items-center gap-1">
          {rail.map(r => (
            <li key={r.id}>
              <button
                type="button"
                onClick={() => setActive(r.id)}
                aria-label={r.label}
                aria-current={active === r.id ? 'page' : undefined}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                  active === r.id ? 'bg-rose-500/25 text-white border border-rose-500/30' : 'hover:bg-white/5'
                }`}
              >
                <span aria-hidden="true">{r.icon}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Sous-navigation" className="w-52 p-3">
        <div className="text-[11px] uppercase tracking-wider text-rose-300/50 px-2 mb-2">
          {rail.find(r => r.id === active)?.label}
        </div>
        <ul className="space-y-1">
          {(sub[active] || []).map(s => (
            <li key={s}>
              <a href="#" className="block px-2.5 py-1.5 rounded-lg text-sm text-rose-200/75 hover:bg-rose-500/10 hover:text-white">
                {s}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}