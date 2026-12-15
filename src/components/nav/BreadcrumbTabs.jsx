import { useState } from 'react'

const tabs = ['Aperçu', 'Activité', 'Paramètres', 'Membres']

export default function BreadcrumbTabs() {
  const [active, setActive] = useState('Aperçu')
  return (
    <div className="bg-[#190b10] border-b border-rose-900/40 text-rose-50">
      <nav aria-label="Fil d’Ariane" className="max-w-6xl mx-auto px-4 pt-4">
        <ol className="flex items-center gap-2 text-xs text-rose-200/60">
          <li><a href="#" className="hover:text-rose-100">Accueil</a></li>
          <li aria-hidden="true">/</li>
          <li><a href="#" className="hover:text-rose-100">Projets</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-rose-100 font-medium">Projet Alpha</li>
        </ol>
      </nav>
      <nav aria-label="Onglets" className="max-w-6xl mx-auto px-4 mt-3">
        <ul role="tablist" className="flex gap-1 border-b border-rose-900/40">
          {tabs.map(t => (
            <li key={t}>
              <button
                type="button"
                role="tab"
                aria-selected={active === t}
                onClick={() => setActive(t)}
                className={`px-4 py-2.5 text-sm border-b-2 -mb-px transition-colors ${
                  active === t ? 'border-rose-400 text-white font-medium' : 'border-transparent text-rose-200/60 hover:text-rose-100'
                }`}
              >
                {t}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}