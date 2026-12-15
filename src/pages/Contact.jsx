import { ArrowUpRight, Mail, Sparkles } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons.jsx'

const PROFILES = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Joel Allohan',
    url: 'https://www.linkedin.com/in/joel-allohan',
    description:
      'Échangeons sur une collaboration, un projet web ou une opportunité produit.',
    icon: LinkedinIcon,
    iconTone: 'bg-[#0a66c2]/10 text-[#0a66c2] dark:text-[#6bb0f5]',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@MJoel-Neel',
    url: 'https://github.com/MJoel-Neel',
    description:
      'Parcourez les dépôts, les évolutions de NavKit et les contributions open source.',
    icon: GithubIcon,
    iconTone: 'bg-foreground/10 text-foreground',
  },
]

export default function Contact() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-medium text-muted-foreground">
          <Sparkles className="h-3 w-3 text-primary" />
          Collaboration
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Travaillons <span className="text-primary">ensemble</span>
        </h1>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
          Vous souhaitez contribuer à NavKit, proposer une amélioration ou simplement échanger
          autour d’un projet ? Retrouvez-moi directement sur les réseaux ci-dessous.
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
                className="group relative flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-5 text-card-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border ${p.iconTone}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold">{p.name}</div>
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
              </a>
            </li>
          )
        })}
      </ul>

      <div className="rounded-2xl border border-dashed border-border bg-card/50 p-5 text-center sm:p-6">
        <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Mail className="h-4 w-4" />
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Un message direct ? Le plus simple reste LinkedIn — je réponds généralement sous 48 h.
        </p>
      </div>
    </div>
  )
}