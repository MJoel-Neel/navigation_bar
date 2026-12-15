import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { components } from '../data/components.js'
import PreviewFrame from '../components/PreviewFrame.jsx'
import CodeViewer from '../components/CodeViewer.jsx'
import { isFavorite, toggleFavorite } from '../lib/favorites.js'
import { downloadComponent } from '../lib/download.js'

export default function ComponentDetail() {
  const { id } = useParams()
  const component = useMemo(() => components.find(c => c.id === id), [id])
  const [tab, setTab] = useState('preview')
  const [fav, setFav] = useState(false)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => { if (component) setFav(isFavorite(component.id)) }, [component])

  if (!component) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-semibold text-slate-900">Composant introuvable</h1>
        <Link to="/explore" className="mt-4 inline-block text-cyan-700 font-medium hover:underline">Retour à la bibliothèque</Link>
      </div>
    )
  }

  async function onDownload() {
    setDownloading(true)
    try { await downloadComponent(component) } finally { setDownloading(false) }
  }

  return (
    <div className="space-y-6">
      <nav aria-label="Fil d’Ariane" className="text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-900">Accueil</Link> / <Link to="/explore" className="hover:text-slate-900">Explorer</Link> / <span className="text-slate-900">{component.name}</span>
      </nav>

      <header className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{component.name}</h1>
          <p className="text-slate-600 mt-2 max-w-2xl">{component.description}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="px-2 py-1 rounded bg-slate-100 text-xs text-slate-700">{component.category}</span>
            <span className="px-2 py-1 rounded bg-slate-100 text-xs text-slate-700">{component.subcategory}</span>
            {(component.tags || []).map(t => <span key={t} className="px-2 py-1 rounded bg-cyan-50 text-xs text-cyan-800">{t}</span>)}
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <button type="button" onClick={() => setFav(toggleFavorite(component.id).includes(component.id))}
            aria-pressed={fav}
            className={`px-4 py-2 rounded-lg border text-sm ${fav ? 'bg-amber-50 border-amber-300 text-amber-800' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}`}>
            {fav ? '★ Retirer des favoris' : '☆ Ajouter aux favoris'}
          </button>
          <button type="button" onClick={onDownload} disabled={downloading}
            className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm disabled:opacity-60">
            {downloading ? 'Préparation…' : 'Télécharger ZIP'}
          </button>
        </div>
      </header>

      <div className="flex gap-1 border-b border-slate-200" role="tablist">
        {['preview', 'code', 'info'].map(t => (
          <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm -mb-px border-b-2 ${tab === t ? 'border-cyan-500 text-slate-900 font-medium' : 'border-transparent text-slate-500 hover:text-slate-800'}`}>
            {t === 'preview' ? 'Prévisualisation' : t === 'code' ? 'Code source' : 'Informations'}
          </button>
        ))}
      </div>

      {tab === 'preview' && <PreviewFrame source={component.source} componentName={component.component.name} />}
      {tab === 'code' && <CodeViewer files={component.files} />}
      {tab === 'info' && (
        <dl className="grid sm:grid-cols-2 gap-4 bg-white border border-slate-200 rounded-xl p-5">
          <div><dt className="text-xs uppercase text-slate-500">Catégorie</dt><dd className="text-sm text-slate-900">{component.category}</dd></div>
          <div><dt className="text-xs uppercase text-slate-500">Sous-catégorie</dt><dd className="text-sm text-slate-900">{component.subcategory}</dd></div>
          <div><dt className="text-xs uppercase text-slate-500">Position</dt><dd className="text-sm text-slate-900">{component.position}</dd></div>
          <div><dt className="text-xs uppercase text-slate-500">Style</dt><dd className="text-sm text-slate-900">{component.style}</dd></div>
          <div><dt className="text-xs uppercase text-slate-500">Comportement</dt><dd className="text-sm text-slate-900">{component.behavior}</dd></div>
          <div><dt className="text-xs uppercase text-slate-500">Responsive</dt><dd className="text-sm text-slate-900">{component.responsive ? 'Oui' : 'Non'}</dd></div>
          <div><dt className="text-xs uppercase text-slate-500">Technologies</dt><dd className="text-sm text-slate-900">{(component.tech || []).join(', ')}</dd></div>
          <div><dt className="text-xs uppercase text-slate-500">Utilisations</dt><dd className="text-sm text-slate-900">{(component.usage || []).join(', ')}</dd></div>
          <div><dt className="text-xs uppercase text-slate-500">Ajouté le</dt><dd className="text-sm text-slate-900">{component.addedAt}</dd></div>
          <div><dt className="text-xs uppercase text-slate-500">Statut</dt><dd className="text-sm text-slate-900">{component.status}</dd></div>
        </dl>
      )}
    </div>
  )
}