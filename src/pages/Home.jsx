import { Link } from 'react-router-dom'
import { components } from '../data/components.js'
import ComponentCard from '../components/ComponentCard.jsx'

const categories = ['Navbar', 'Header', 'Sidebar', 'Navigation Menu', 'Dropdown Menu', 'Mega Menu', 'Mobile Navigation', 'Dashboard Navigation', 'SaaS Navigation', 'E-commerce Navigation', 'Tab Navigation', 'Breadcrumb', 'Floating Navigation', 'Full-screen Navigation', 'Advanced Navigation']

export default function Home() {
  const latest = [...components].sort((a,b) => (b.addedAt||'').localeCompare(a.addedAt||'')).slice(0, 6)
  const countByCat = components.reduce((acc, c) => { acc[c.category] = (acc[c.category]||0)+1; return acc }, {})
  return (
    <div className="space-y-12">
      <section className="text-center py-10">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">La bibliothèque de navigation web</h1>
        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">Découvrez, prévisualisez, copiez et téléchargez des composants de navigation React prêts à l'emploi.</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link to="/explore" className="px-5 py-2.5 rounded-lg bg-slate-900 text-white font-medium">Explorer la bibliothèque</Link>
          <Link to="/categories" className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-100">Voir les catégories</Link>
        </div>
        <p className="mt-4 text-sm text-slate-500">{components.length} composants disponibles</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-slate-900 mb-4">Catégories</h2>
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {categories.map(cat => (
            <li key={cat}>
              <Link to={`/explore?category=${encodeURIComponent(cat)}`} className="block p-3 rounded-xl border border-slate-200 bg-white hover:border-slate-300">
                <div className="font-medium text-slate-900 text-sm">{cat}</div>
                <div className="text-xs text-slate-500">{countByCat[cat] || 0} composant(s)</div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold text-slate-900">Derniers ajouts</h2>
          <Link to="/explore" className="text-sm text-cyan-700 font-medium hover:underline">Tout voir</Link>
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {latest.map(c => <li key={c.id}><ComponentCard component={c} /></li>)}
        </ul>
      </section>
    </div>
  )
}