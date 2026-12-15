import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { components } from '../data/components.js'
import { getFavorites } from '../lib/favorites.js'
import ComponentCard from '../components/ComponentCard.jsx'

export default function Favorites() {
  const [ids, setIds] = useState(getFavorites())
  useEffect(() => {
    const on = () => setIds(getFavorites())
    window.addEventListener('navkit:favorites-changed', on)
    return () => window.removeEventListener('navkit:favorites-changed', on)
  }, [])
  const items = components.filter(c => ids.includes(c.id))
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Favoris</h1>
      <p className="text-slate-600 mb-8">Les composants que vous avez enregistrés.</p>
      {items.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-slate-300 rounded-xl bg-white">
          <p className="text-slate-700">Vous n’avez encore aucun favori.</p>
          <Link to="/explore" className="mt-3 inline-block px-4 py-2 rounded-lg bg-slate-900 text-white text-sm">Explorer la bibliothèque</Link>
        </div>
      ) : (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(c => <li key={c.id}><ComponentCard component={c} /></li>)}
        </ul>
      )}
    </div>
  )
}