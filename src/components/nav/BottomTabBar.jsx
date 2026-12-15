import { useState } from 'react'

const tabs = [
  { label: 'Accueil', icon: '⌂' },
  { label: 'Recherche', icon: '⌕' },
  { label: 'Favoris', icon: '★' },
  { label: 'Profil', icon: '☺' },
]

export default function BottomTabBar() {
  const [active, setActive] = useState('Accueil')
  return (
    <nav aria-label="Navigation mobile" className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 md:hidden">
      <ul className="grid grid-cols-4">
        {tabs.map(t => (
          <li key={t.label}>
            <button type="button" onClick={() => setActive(t.label)}
              aria-current={active === t.label ? 'page' : undefined}
              className={`w-full py-3 flex flex-col items-center gap-1 text-xs ${active === t.label ? 'text-cyan-600' : 'text-slate-500'}`}>
              <span aria-hidden="true" className="text-lg">{t.icon}</span>
              {t.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}