import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { isFavorite, toggleFavorite } from '../lib/favorites.js'
import ComponentThumbnail from './ComponentThumbnail.jsx'

export default function ComponentCard({ component, view = 'grid' }) {
  const navigate = useNavigate()
  const [fav, setFav] = useState(isFavorite(component.id))

  useEffect(() => {
    const on = () => setFav(isFavorite(component.id))
    window.addEventListener('navkit:favorites-changed', on)
    return () => window.removeEventListener('navkit:favorites-changed', on)
  }, [component.id])

  function onFav(e) {
    e.preventDefault()
    e.stopPropagation()
    setFav(toggleFavorite(component.id).includes(component.id))
  }

  const thumbnailWidth = component.thumbnailWidth || 1200

  if (view === 'list') {
    return (
      <Card className="flex items-center gap-3 p-3">
        <div
          className="shrink-0 cursor-pointer overflow-hidden rounded-md border border-border"
          onClick={() => navigate(`/component/${component.id}`)}
        >
          <ComponentThumbnail
            component={component.component}
            designWidth={thumbnailWidth}
            className="h-14 w-28"
          />
        </div>
        <div className="min-w-0 flex-1">
          <Link
            to={`/component/${component.id}`}
            className="block truncate font-medium text-card-foreground hover:underline"
          >
            {component.name}
          </Link>
          <p className="truncate text-xs text-muted-foreground">
            {component.description}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onFav}
          aria-pressed={fav}
          aria-label={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          <Heart className={`h-4 w-4 ${fav ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
        </Button>
      </Card>
    )
  }

  return (
    <Card className="group flex flex-col overflow-hidden transition-shadow hover:shadow-md">
      {/* div cliquable au lieu de <Link> pour éviter <a> dans <a> */}
      <div
        className="relative cursor-pointer border-b border-border"
        onClick={() => navigate(`/component/${component.id}`)}
      >
        <ComponentThumbnail
          component={component.component}
          designWidth={thumbnailWidth}
          className="h-40 w-full"
        />
        <Badge
          variant="secondary"
          className="absolute right-2 top-2 z-10 text-[10px] bg-secondary text-secondary-foreground"
        >
          {component.category}
        </Badge>
      </div>

      <CardHeader className="flex-row items-start justify-between gap-2 space-y-0 pb-2">
        <Link
          to={`/component/${component.id}`}
          className="font-semibold leading-tight text-card-foreground hover:underline"
        >
          {component.name}
        </Link>
        <Button
          variant="ghost"
          size="icon"
          className="-mr-2 -mt-2 shrink-0"
          onClick={onFav}
          aria-pressed={fav}
          aria-label={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          <Heart className={`h-4 w-4 ${fav ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
        </Button>
      </CardHeader>

      <CardContent className="flex-1 pt-0">
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {component.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-1">
          {(component.tags || []).slice(0, 3).map(t => (
            <Badge
              key={t}
              variant="outline"
              className="border-border text-[10px] font-normal text-muted-foreground"
            >
              {t}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="justify-between border-t border-border pt-3 text-xs text-muted-foreground">
        <span>{component.position}</span>
        <Link
          to={`/component/${component.id}`}
          className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
        >
          Aperçu <ArrowRight className="h-3 w-3" />
        </Link>
      </CardFooter>
    </Card>
  )
}