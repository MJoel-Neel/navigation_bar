import { ScrollArea } from '@/components/ui/scroll-area'

export const DEMO_SECTIONS = [
  { id: 'hero', label: 'Hero marketing' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'saas', label: 'SaaS / Pricing' },
  { id: 'blog', label: 'Blog / Éditorial' },
  { id: 'blank', label: 'Surface vide' },
]

function HeroContent() {
  return (
    <div className="flex h-full min-h-full flex-1 flex-col justify-center gap-4 px-5 py-6 @md:px-10">
      <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-muted/50 px-2.5 py-0.5 text-[11px] text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        Démo en contexte réel
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight @md:text-3xl">
          Construisez plus vite avec des composants vivants
        </h2>
        <p className="max-w-xl text-sm text-muted-foreground">
          Cette section simule une page réelle pour visualiser les barres transparentes,
          sticky, glassmorphism, les sidebars et les menus superposés.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          Commencer
        </span>
        <span className="rounded-lg border border-border bg-background px-4 py-2 text-sm">
          Documentation
        </span>
      </div>

      <div className="grid max-w-lg grid-cols-3 gap-3 pt-2">
        {['120+', '99.9%', '24/7'].map(s => (
          <div key={s} className="rounded-lg border border-border bg-card p-2.5 text-center">
            <div className="text-base font-bold @md:text-lg">{s}</div>
            <div className="text-[11px] text-muted-foreground">Statistique</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DashboardContent() {
  const bars = [35, 55, 40, 70, 60, 85, 50, 75, 65, 90, 72, 80]
  return (
    <div className="flex h-full min-h-0 w-full flex-1 flex-col gap-3 p-4 @md:p-5">
      <div className="flex shrink-0 items-center justify-between">
        <h3 className="text-base font-semibold @md:text-lg">Vue d’ensemble</h3>
        <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
          Temps réel
        </span>
      </div>

      <div className="grid shrink-0 grid-cols-2 gap-2 @lg:grid-cols-4">
        {['Revenus', 'Utilisateurs', 'Commandes', 'Conversion'].map((k, i) => (
          <div key={k} className="rounded-lg border border-border bg-card p-2.5">
            <div className="text-[11px] text-muted-foreground">{k}</div>
            <div className="text-sm font-bold @md:text-lg">
              {['12 480 €', '3 204', '892', '4,2 %'][i]}
            </div>
          </div>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 gap-3 @lg:grid-cols-3">
        <div className="flex min-h-0 flex-col rounded-lg border border-border bg-card p-3 @lg:col-span-2">
          <div className="mb-2 shrink-0 text-xs font-medium text-muted-foreground">
            Activité
          </div>
          <div className="flex min-h-[110px] flex-1 items-end gap-1.5">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-primary/70"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className="flex min-h-0 flex-col rounded-lg border border-border bg-card p-3">
          <div className="mb-2 shrink-0 text-xs font-medium text-muted-foreground">
            Derniers événements
          </div>
          <ul className="space-y-2 text-xs">
            {['Nouveau projet créé', 'Membre invité', 'Rapport exporté'].map(t => (
              <li key={t} className="flex items-center gap-2 text-muted-foreground">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function EcommerceContent() {
  return (
    <div className="flex h-full min-h-0 w-full flex-1 flex-col gap-3 p-4 @md:p-5">
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {['Tous', 'Nouveautés', 'Promotions', 'Accessoires'].map((c, i) => (
          <span
            key={c}
            className={`rounded-full px-2.5 py-1 text-[11px] ${
              i === 0
                ? 'bg-primary text-primary-foreground'
                : 'border border-border text-muted-foreground'
            }`}
          >
            {c}
          </span>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-2 gap-3 @lg:grid-cols-4">
        {[1, 2, 3, 4].map(i => (
          <div
            key={i}
            className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-border bg-card"
          >
            <div className="flex min-h-[60px] flex-1 items-center justify-center bg-gradient-to-br from-primary/20 to-accent/10 text-xs text-muted-foreground">
              Produit {i}
            </div>
            <div className="shrink-0 p-2.5">
              <div className="truncate text-xs font-medium">Article {i}</div>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-sm font-semibold text-primary">
                  {i * 19},00 €
                </span>
                <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                  Ajouter
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SaasContent() {
  return (
    <div className="flex h-full min-h-0 w-full flex-1 flex-col justify-center gap-5 px-4 py-5 @md:px-8">
      <div className="shrink-0 text-center">
        <h3 className="text-lg font-bold @md:text-2xl">Des tarifs simples</h3>
        <p className="text-xs text-muted-foreground">
          Sans engagement, évolutif selon votre équipe.
        </p>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 @lg:max-h-[300px] @lg:grid-cols-3">
        {['Starter', 'Pro', 'Entreprise'].map((p, i) => (
          <div
            key={p}
            className={`flex flex-col rounded-xl border p-4 ${
              i === 1
                ? 'border-primary bg-primary/5 shadow-sm'
                : 'border-border bg-card'
            }`}
          >
            <div className="text-xs font-medium text-muted-foreground">{p}</div>
            <div className="mt-1 text-lg font-bold @md:text-xl">
              {['0€', '29€', 'Sur devis'][i]}
            </div>
            <ul className="mt-2 flex-1 space-y-1 text-xs text-muted-foreground">
              <li>• Projets illimités</li>
              <li>• Support prioritaire</li>
              <li>• Analytique avancée</li>
            </ul>
            <div
              className={`mt-3 rounded-lg py-1.5 text-center text-xs font-medium ${
                i === 1
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border'
              }`}
            >
              Choisir
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function BlogContent() {
  return (
    <div className="flex h-full min-h-0 w-full flex-1 flex-col gap-3 p-4 @md:p-5">
      <div className="flex min-h-0 flex-1 flex-col justify-center rounded-xl border border-border bg-card p-4">
        <div className="text-[10px] uppercase tracking-wide text-primary">
          À la une
        </div>
        <h3 className="mt-1 text-base font-bold @md:text-xl">
          Concevoir des navigations accessibles et responsives
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Bonnes pratiques de container queries, états de focus et menus mobiles.
        </p>
      </div>

      <div className="grid shrink-0 grid-cols-1 gap-3 @md:grid-cols-2">
        {[1, 2].map(i => (
          <div key={i} className="rounded-xl border border-border bg-card p-3">
            <div className="text-[10px] text-muted-foreground">
              Article · 5 min
            </div>
            <div className="mt-1 text-sm font-medium">Guide pratique #{i}</div>
            <p className="mt-1 text-xs text-muted-foreground">
              Extrait d’article pour tester la lisibilité du contenu.
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function BlankContent() {
  return (
    <div className="flex h-full min-h-full flex-1 items-center justify-center p-6">
      <div className="rounded-lg border border-dashed border-border px-4 py-3 text-xs text-muted-foreground">
        Surface neutre — le composant est seul dans son conteneur.
      </div>
    </div>
  )
}

function SectionContent({ section }) {
  switch (section) {
    case 'dashboard':
      return <DashboardContent />
    case 'ecommerce':
      return <EcommerceContent />
    case 'saas':
      return <SaasContent />
    case 'blog':
      return <BlogContent />
    case 'blank':
      return <BlankContent />
    case 'hero':
    default:
      return <HeroContent />
  }
}

export default function DemoStage({
  Component,
  layout = 'top',
  overlay = false,
  section = 'hero',
  thumbnail = false,
}) {
  const renderContent = () => (
    <SectionContent section={section} />
  )

  const scrollable = (children) =>
    thumbnail ? (
      <div className="flex h-full w-full flex-col overflow-hidden">{children}</div>
    ) : (
      <ScrollArea className="h-full w-full">
        <div className="flex min-h-full w-full flex-col">{children}</div>
      </ScrollArea>
    )

  const rootClass =
    'relative h-full w-full overflow-hidden bg-background text-foreground @container'

  if (layout === 'sidebar') {
    return (
      <div className={`${rootClass} flex`}>
        <div className="z-20 h-full max-w-[42%] shrink-0 @md:max-w-none">
          {Component ? <Component /> : null}
        </div>
        <div className="min-w-0 flex-1">{scrollable(renderContent())}</div>
      </div>
    )
  }

  if (layout === 'bottom') {
    return (
      <div className={`${rootClass} flex flex-col`}>
        <div className="min-h-0 flex-1">{scrollable(renderContent())}</div>
        <div className="z-20 shrink-0">{Component ? <Component /> : null}</div>
      </div>
    )
  }

  if (layout === 'floating-fab') {
    return (
      <div className={rootClass}>
        {scrollable(renderContent())}
        <div className="absolute bottom-4 right-4 z-30">
          {Component ? <Component /> : null}
        </div>
      </div>
    )
  }

  if (layout === 'floating-top') {
    return (
      <div className={rootClass}>
        <div className="h-full w-full pt-14">
          {scrollable(renderContent())}
        </div>
        <div className="absolute inset-x-0 top-2 z-30 flex justify-center px-3">
          <div className="w-full max-w-2xl">{Component ? <Component /> : null}</div>
        </div>
      </div>
    )
  }

  if (overlay) {
    return (
      <div className={rootClass}>
        <div className="h-full w-full pt-16">
          {scrollable(renderContent())}
        </div>
        <div className="absolute inset-x-0 top-0 z-30">
          {Component ? <Component /> : null}
        </div>
      </div>
    )
  }

  return (
    <div className={`${rootClass} flex flex-col`}>
      <div className="z-30 shrink-0">{Component ? <Component /> : null}</div>
      <div className="min-h-0 flex-1">{scrollable(renderContent())}</div>
    </div>
  )
}