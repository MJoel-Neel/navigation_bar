import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { isFavorite, toggleFavorite } from '../lib/favorites.js'

export default function ComponentCard({ component, view = 'grid' }) {
  const [fav, setFav] = useState(isFavorite(component.id))

  useEffect(() => {
    const on = () => setFav(isFavorite(component.id))
    window.addEventListener('navkit:favorites-changed', on)
    return () => window.removeEventListener('navkit:favorites-changed', on)
  }, [component.id])

  function onFav(e) {
    e.preventDefault(); e.stopPropagation()
    const next = toggleFavorite(component.id)
    setFav(next.includes(component.id))
  }

  if (view === 'list') {
    return (
      <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300">
        <div className="w-12 h-12 rounded-lg bg-slate-100 shrink-0" aria-hidden="true" />
        <div className="flex-1 min-w-0">
          <Link to={`/component/${component.id}`} className="font-medium text-slate-900 hover:underline">{component.name}</Link>
          <p className="text-sm text-slate-500 truncate">{component.description}</p>
        </div>
        <span className="text-xs text-slate-500 hidden sm:inline">{component.category}</span>
        <button type="button" onClick={onFav} aria-pressed={fav} aria-label={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          className="p-2 text-lg">{fav ? '★' : '☆'}</button>
      </div>
    )
  }

  return (
    <article className="rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-slate-300 transition-colors">
      <div className="h-32 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center" aria-hidden="true">
        <span className="text-xs text-slate-500">{component.category}</span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/component/${component.id}`} className="font-semibold text-slate-900 hover:underline">{component.name}</Link>
          <button type="button" onClick={onFav} aria-pressed={fav} aria-label={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            className="text-lg leading-none">{fav ? '★' : '☆'}</button>
        </div>
        <p className="text-sm text-slate-500 mt-1 line-clamp-2">{component.description}</p>
        <div className="flex flex-wrap gap-1 mt-3">
          {(component.tags || []).slice(0, 3).map(t => (
            <span key={t} className="px-1.5 py-0.5 rounded bg-slate-100 text-[11px] text-slate-600">{t}</span>
          ))}
        </div>
        <Link to={`/component/${component.id}`} className="mt-3 inline-block text-sm font-medium text-cyan-700 hover:underline">Voir le composant →</Link>
      </div>
    </article>
  )
}