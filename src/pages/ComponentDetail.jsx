import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { components } from '../data/components.js'
import PreviewFrame from '../components/PreviewFrame.jsx'
import CodeViewer from '../components/CodeViewer.jsx'
import { isFavorite, toggleFavorite } from '../lib/favorites.js'
import { downloadComponent } from '../lib/download.js'
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Heart , Download} from 'lucide-react'

export default function ComponentDetail() {
  const { id } = useParams()
  const component = useMemo(() => components.find(c => c.id === id), [id])
  const [tab, setTab] = useState('preview')
  const [fav, setFav] = useState(false)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    if (component) setFav(isFavorite(component.id))
  }, [component])

  if (!component) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-semibold text-main">Composant introuvable</h1>
        <Link to="/explore" className="mt-4 inline-block text-accent font-medium hover:underline">
          Retour à la bibliothèque
        </Link>
      </div>
    )
  }

  async function onDownload() {
    setDownloading(true)
    try { await downloadComponent(component) } finally { setDownloading(false) }
  }

  return (
    <div className="space-y-6">
      <nav aria-label="Fil d’Ariane" className="text-xs text-subtle">
        <Link to="/" className="hover:text-main">Accueil</Link> /{' '}
        <Link to="/explore" className="hover:text-main">Explorer</Link> /{' '}
        <span className="text-main">{component.name}</span>
      </nav>

      <header className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 text-card-foreground md:flex-row md:items-start md:justify-between">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
              {component.category}
            </Badge>
            <Badge variant="outline" className="border-border text-muted-foreground">
              {component.subcategory}
            </Badge>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-card-foreground md:text-3xl">
            {component.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            {component.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {(component.tags || []).map(t => (
              <Badge key={t} variant="outline" className="border-border text-xs font-normal text-muted-foreground">
                {t}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 gap-2">
          <Button
            variant={fav ? 'secondary' : 'outline'}
            onClick={() => setFav(toggleFavorite(component.id).includes(component.id))}
            aria-pressed={fav}
          >
            <Heart className={`mr-1.5 h-4 w-4 ${fav ? 'fill-primary text-primary' : ''}`} />
            {fav ? 'Favori' : 'Ajouter aux favoris'}
          </Button>
          <Button onClick={onDownload} disabled={downloading}>
            <Download className="mr-1.5 h-4 w-4" />
            {downloading ? 'Préparation…' : 'Télécharger ZIP'}
          </Button>
        </div>
      </header>

      <div className="flex gap-1 border-b border-line" role="tablist">
        {['preview', 'code', 'info'].map(t => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm -mb-px border-b-2 transition-colors ${tab === t
                ? 'border-accent text-main font-medium'
                : 'border-transparent text-muted hover:text-main'
              }`}
          >
            {t === 'preview' ? 'Aperçu vivant' : t === 'code' ? 'Code source' : 'Informations'}
          </button>
        ))}
      </div>

      {tab === 'preview' && (
        <PreviewFrame component={component.component} componentName={component.component.name} />
      )}

      {tab === 'code' && <CodeViewer files={component.files} />}

      {tab === 'info' && (
        <dl className="grid sm:grid-cols-2 gap-4 bg-card border border-line rounded-2xl p-6">
          <div><dt className="text-[11px] uppercase text-subtle">Catégorie</dt><dd className="text-sm text-main mt-0.5">{component.category}</dd></div>
          <div><dt className="text-[11px] uppercase text-subtle">Sous-catégorie</dt><dd className="text-sm text-main mt-0.5">{component.subcategory}</dd></div>
          <div><dt className="text-[11px] uppercase text-subtle">Position</dt><dd className="text-sm text-main mt-0.5">{component.position}</dd></div>
          <div><dt className="text-[11px] uppercase text-subtle">Style</dt><dd className="text-sm text-main mt-0.5">{component.style}</dd></div>
          <div><dt className="text-[11px] uppercase text-subtle">Comportement</dt><dd className="text-sm text-main mt-0.5">{component.behavior}</dd></div>
          <div><dt className="text-[11px] uppercase text-subtle">Responsive</dt><dd className="text-sm text-main mt-0.5">{component.responsive ? 'Oui' : 'Non'}</dd></div>
          <div><dt className="text-[11px] uppercase text-subtle">Technologies</dt><dd className="text-sm text-main mt-0.5">{(component.tech || []).join(', ')}</dd></div>
          <div><dt className="text-[11px] uppercase text-subtle">Utilisations</dt><dd className="text-sm text-main mt-0.5">{(component.usage || []).join(', ')}</dd></div>
        </dl>
      )}
    </div>
  )
}