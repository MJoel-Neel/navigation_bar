import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { isFavorite, toggleFavorite } from '../lib/favorites.js'
import ComponentThumbnail from './ComponentThumbnail.jsx'
import { cn } from '@/lib/utils'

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

  const layout =
    component.demoLayout ||
    (component.position === 'Left'
      ? 'sidebar'
      : component.position === 'Bottom'
      ? 'bottom'
      : component.position === 'Floating'
      ? 'floating-top'
      : 'top')

  const thumbnailProps = {
    component: component.component,
    designWidth: component.thumbnailWidth || 1000,
    designHeight: component.thumbnailHeight || 560,
    section: component.thumbnailSection || 'hero',
    layout,
    overlay: Boolean(component.demoOverlay),
  }

  if (view === 'list') {
    return (
      <Card className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center">
        <div
          className="h-28 w-full shrink-0 cursor-pointer overflow-hidden rounded-lg border border-border bg-muted/20 sm:w-56"
          onClick={() => navigate(`/component/${component.id}`)}
        >
          <ComponentThumbnail {...thumbnailProps} className="h-full w-full" />
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={`/component/${component.id}`}
              className="truncate text-sm font-semibold text-card-foreground hover:underline"
            >
              {component.name}
            </Link>
            <Badge variant="secondary" className="text-[10px]">
              {component.category}
            </Badge>
            <span className="text-[11px] text-muted-foreground">
              {component.position}
            </span>
          </div>

          <p className="line-clamp-1 text-xs text-muted-foreground">
            {component.description}
          </p>

          <div className="flex flex-wrap gap-1 pt-1">
            {(component.tags || []).slice(0, 4).map(t => (
              <Badge
                key={t}
                variant="outline"
                className="text-[10px] font-normal text-muted-foreground"
              >
                {t}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-2 sm:flex-col sm:items-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={onFav}
            aria-pressed={fav}
            aria-label={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          >
            <Heart
              className={cn(
                'h-4 w-4',
                fav ? 'fill-primary text-primary' : 'text-muted-foreground'
              )}
            />
          </Button>
          <Link
            to={`/component/${component.id}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            Aperçu <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </Card>
    )
  }

  return (
    <Card className="group flex flex-col overflow-hidden border-border bg-card text-card-foreground transition-all hover:border-primary/40 hover:shadow-lg">
      <div
        className="relative cursor-pointer border-b border-border bg-muted/30 p-2"
        onClick={() => navigate(`/component/${component.id}`)}
      >
        <div className="overflow-hidden rounded-lg border border-border/70 bg-background">
          <ComponentThumbnail {...thumbnailProps} className="aspect-16/10 w-full" />
        </div>
      </div>

      <CardHeader className="space-y-1.5 p-4 pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              to={`/component/${component.id}`}
              className="block truncate text-base font-semibold leading-tight text-card-foreground hover:underline"
            >
              {component.name}
            </Link>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <Badge variant="secondary" className="text-[10px]">
                {component.category}
              </Badge>
              <span className="text-[11px] text-muted-foreground">
                {component.position}
              </span>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="-mr-2 -mt-2 shrink-0"
            onClick={onFav}
            aria-pressed={fav}
            aria-label={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          >
            <Heart
              className={cn(
                'h-4 w-4',
                fav ? 'fill-primary text-primary' : 'text-muted-foreground'
              )}
            />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 px-4 pb-2 pt-0">
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {component.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1">
          {(component.tags || []).slice(0, 3).map(t => (
            <Badge
              key={t}
              variant="outline"
              className="text-[10px] font-normal text-muted-foreground"
            >
              {t}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="justify-between border-t border-border px-4 py-3 text-xs text-muted-foreground">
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