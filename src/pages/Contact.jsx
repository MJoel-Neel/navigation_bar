import { ArrowUpRight, Sparkles } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons.jsx'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'

const PROFILES = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Joel Allohan',
    url: 'https://www.linkedin.com/in/joel-allohan',
    description:
      'Échangeons sur une collaboration, un projet web ou une opportunité produit.',
    icon: LinkedinIcon,
    iconTone: 'bg-[#0a66c2]/15 text-[#0a66c2] dark:text-[#6bb0f5]',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@MJoel-Neel',
    url: 'https://github.com/MJoel-Neel',
    description:
      'Parcourez les dépôts, les évolutions de NavKit et les contributions open source.',
    icon: GithubIcon,
    iconTone: 'bg-muted text-foreground',
  },
]

export default function Contact() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <Badge
          variant="outline"
          className="mb-3 gap-1.5 border-border bg-card text-xs font-medium text-muted-foreground"
        >
          <Sparkles className="h-3 w-3 text-primary" />
          Collaboration
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Travaillons <span className="text-primary">ensemble</span>
        </h1>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
          Vous souhaitez contribuer à NavKit, proposer une amélioration ou simplement
          échanger autour d’un projet ? Retrouvez-moi directement sur les réseaux ci-dessous.
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2">
        {PROFILES.map(p => {
          const Icon = p.icon
          return (
            <li key={p.id} className="min-w-0">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full"
              >
                <Card className="flex h-full flex-col gap-4 border-border bg-card p-5 text-card-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border ${p.iconTone}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-card-foreground">
                          {p.name}
                        </div>
                        <div className="truncate text-xs text-muted-foreground">
                          {p.handle}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>

                  <p className="text-sm text-muted-foreground">{p.description}</p>

                  <span className="mt-auto inline-flex items-center gap-1 text-xs font-medium text-primary">
                    Ouvrir le profil
                  </span>
                </Card>
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}