import { useState } from 'react'

const tabs = ['Aperçu', 'Activité', 'Paramètres', 'Membres']

export default function BreadcrumbTabs() {
  const [active, setActive] = useState('Aperçu')
  return (
    <div className="bg-white border-b border-slate-200">
      <nav aria-label="Fil d’Ariane" className="max-w-6xl mx-auto px-4 pt-4">
        <ol className="flex items-center gap-2 text-sm text-slate-500">
          <li><a href="#" className="hover:text-slate-900">Accueil</a></li>
          <li aria-hidden="true">/</li>
          <li><a href="#" className="hover:text-slate-900">Projets</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-slate-900 font-medium">Projet Alpha</li>
        </ol>
      </nav>
      <nav aria-label="Onglets" className="max-w-6xl mx-auto px-4 mt-3">
        <ul role="tablist" className="flex gap-1 border-b border-slate-200">
          {tabs.map(t => (
            <li key={t}>
              <button type="button" role="tab" aria-selected={active === t}
                onClick={() => setActive(t)}
                className={`px-4 py-2 text-sm border-b-2 -mb-px ${active === t ? 'border-cyan-500 text-slate-900 font-medium' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
                {t}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}