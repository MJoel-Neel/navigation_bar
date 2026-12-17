import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Library } from 'lucide-react'
import { components } from '../data/components.js'
import { getFavorites } from '../lib/favorites.js'
import ComponentCard from '../components/ComponentCard.jsx'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export default function Favorites() {
  const [ids, setIds] = useState(getFavorites())

  useEffect(() => {
    const on = () => setIds(getFavorites())
    window.addEventListener('navkit:favorites-changed', on)
    return () => window.removeEventListener('navkit:favorites-changed', on)
  }, [])

  const items = components.filter(c => ids.includes(c.id))

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Favoris
        </h1>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">
          Les composants que vous avez enregistrés.
        </p>
      </header>

      {items.length === 0 ? (
        <Card className="border-dashed border-border bg-card text-card-foreground">
          <CardContent className="flex flex-col items-center justify-center gap-4 py-14 text-center sm:py-16">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Heart className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-medium text-card-foreground">
                Vous n’avez encore aucun favori.
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Cliquez sur le cœur d’une carte pour l’enregistrer ici.
              </p>
            </div>
            <Link
              to="/explore"
              className={cn(buttonVariants({ variant: 'default' }))}
            >
              <Library className="mr-1.5 h-4 w-4" />
              Explorer la bibliothèque
            </Link>
          </CardContent>
        </Card>
      ) : (
        <>
          <p className="text-sm text-muted-foreground" role="status">
            {items.length} composant{items.length > 1 ? 's' : ''} enregistré{items.length > 1 ? 's' : ''}
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
            {items.map(c => (
              <li key={c.id} className="min-w-0">
                <ComponentCard component={c} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}