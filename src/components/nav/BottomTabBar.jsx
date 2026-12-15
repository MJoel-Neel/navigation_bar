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
    <nav aria-label="Navigation mobile" className="fixed bottom-0 left-0 right-0 bg-[#190b10]/95 backdrop-blur border-t border-rose-500/25">
      <ul className="grid grid-cols-4 max-w-md mx-auto">
        {tabs.map(t => (
          <li key={t.label}>
            <button
              type="button"
              onClick={() => setActive(t.label)}
              aria-current={active === t.label ? 'page' : undefined}
              className={`w-full py-3 flex flex-col items-center gap-0.5 text-[11px] transition-colors ${
                active === t.label ? 'text-rose-400 font-medium' : 'text-rose-200/50'
              }`}
            >
              <span aria-hidden="true" className="text-lg leading-none">{t.icon}</span>
              {t.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}