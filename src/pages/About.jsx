import { BookOpen, Code2, Layers, Sparkles } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const OBJECTIVES = [
  { icon: Layers, title: 'Catalogue exploitable', desc: 'Une bibliothèque de composants prêts à l’emploi, réellement téléchargeables.' },
  { icon: Sparkles, title: 'Prévisualisation vivante', desc: 'Chaque composant se rend réellement dans son contexte, en Desktop, Tablette et Mobile.' },
  { icon: Code2, title: 'Code exact', desc: 'Le code affiché correspond à celui qui est prévisualisé et téléchargé.' },
  { icon: BookOpen, title: 'Intégration simple', desc: 'Un ZIP propre, un README, un package-info.json — pas de dépendance cachée.' },
]

const STACK = [
  { name: 'React', role: 'UI déclarative et composition' },
  { name: 'Vite', role: 'Dev server et build' },
  { name: 'Tailwind CSS v4', role: 'Tokens de thème et utilitaires' },
  { name: 'shadcn/ui (Base UI)', role: 'Composants accessibles' },
  { name: 'React Router', role: 'Navigation entre pages' },
  { name: 'JSZip', role: 'Génération des archives côté client' },
]

export default function About() {
  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <header>
        <Badge
          variant="outline"
          className="mb-3 border-border bg-card text-xs font-medium text-muted-foreground"
        >
          À propos
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          À propos de{' '}
          <span className="text-primary">NavKit</span>
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          NavKit est une bibliothèque de composants de navigation web — Navbar, Header,
          Sidebar, Menu, Mega Menu, Mobile, Dashboard… — destinée aux développeurs et
          designers qui souhaitent explorer, prévisualiser, copier et télécharger des
          composants React prêts à l’emploi.
        </p>
      </header>

      <section>
        <h2 className="mb-4 text-lg font-semibold tracking-tight text-foreground">
          Objectifs
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {OBJECTIVES.map(o => {
            const Icon = o.icon
            return (
              <li key={o.title}>
                <Card className="h-full border-border bg-card text-card-foreground">
                  <CardHeader className="flex-row items-start gap-3 space-y-0 pb-2">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <CardTitle className="text-sm font-semibold text-card-foreground">
                      {o.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 text-sm text-muted-foreground">
                    {o.desc}
                  </CardContent>
                </Card>
              </li>
            )
          })}
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold tracking-tight text-foreground">
          Stack
        </h2>
        <Card className="border-border bg-card text-card-foreground">
          <CardContent className="p-0">
            <ul className="divide-y divide-border">
              {STACK.map(s => (
                <li
                  key={s.name}
                  className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="text-sm font-medium text-card-foreground">
                    {s.name}
                  </span>
                  <span className="text-xs text-muted-foreground sm:text-right">
                    {s.role}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}