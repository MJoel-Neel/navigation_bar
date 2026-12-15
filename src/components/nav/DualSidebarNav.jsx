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
    <div className="flex bg-white border-r border-slate-200 min-h-[400px]">
      <nav aria-label="Navigation principale" className="w-14 bg-slate-900 text-slate-300 flex flex-col py-3">
        <ul className="flex flex-col items-center gap-1">
          {rail.map(r => (
            <li key={r.id}>
              <button type="button" onClick={() => setActive(r.id)} aria-label={r.label} aria-current={active === r.id ? 'page' : undefined}
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${active === r.id ? 'bg-white/10 text-white' : 'hover:bg-white/5'}`}>
                <span aria-hidden="true">{r.icon}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Sous-navigation" className="w-52 border-r border-slate-200 p-3">
        <div className="text-xs uppercase tracking-wide text-slate-400 px-2 mb-2">
          {rail.find(r => r.id === active)?.label}
        </div>
        <ul className="space-y-1">
          {(sub[active] || []).map(s => (
            <li key={s}>
              <a href="#" className="block px-2 py-1.5 rounded text-sm text-slate-600 hover:bg-slate-100">{s}</a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}