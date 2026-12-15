import { Link } from 'react-router-dom'
import { components } from '../data/components.js'

export default function Categories() {
  const groups = components.reduce((acc, c) => { (acc[c.category] ||= []).push(c); return acc }, {})
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Catégories</h1>
      <p className="text-slate-600 mb-8">Parcourez la bibliothèque par type de navigation.</p>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(groups).map(([cat, items]) => (
          <li key={cat} className="p-4 rounded-xl border border-slate-200 bg-white">
            <h2 className="font-semibold text-slate-900">{cat}</h2>
            <p className="text-sm text-slate-500 mt-1">{items.length} composant(s)</p>
            <ul className="mt-3 space-y-1">
              {items.slice(0, 5).map(c => (
                <li key={c.id}><Link to={`/component/${c.id}`} className="text-sm text-cyan-700 hover:underline">{c.name}</Link></li>
              ))}
            </ul>
            <Link to={`/explore?category=${encodeURIComponent(cat)}`} className="mt-3 inline-block text-sm font-medium text-slate-700 hover:underline">Voir la catégorie →</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}