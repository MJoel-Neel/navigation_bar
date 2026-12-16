import { ScrollArea } from '@/components/ui/scroll-area'

export const DEMO_SECTIONS = [
  { id: 'hero', label: 'Hero marketing' },
  { id: 'hero-dark', label: 'Hero sombre' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'saas', label: 'SaaS / Pricing' },
  { id: 'blog', label: 'Blog / Éditorial' },
  { id: 'portfolio', label: 'Portfolio créatif' },
  { id: 'docs', label: 'Documentation / API' },
  { id: 'social', label: 'Social / Feed' },
  { id: 'media', label: 'Média / Streaming' },
  { id: 'crm', label: 'CRM / Finance' },
  { id: 'long', label: 'Page longue (scroll)' },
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
          <div className="flex min-h-27.5 flex-1 items-end gap-1.5">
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
  const products = [
    { name: 'Modèle 01', price: '19,00 €', image: `${import.meta.env.BASE_URL}demo-products/product-1.svg` },
    { name: 'Modèle 02', price: '38,00 €', image: `${import.meta.env.BASE_URL}demo-products/product-2.svg` },
    { name: 'Modèle 03', price: '57,00 €', image: `${import.meta.env.BASE_URL}demo-products/product-3.svg` },
    { name: 'Modèle 04', price: '76,00 €', image: `${import.meta.env.BASE_URL}demo-products/product-4.svg` },
  ]

  return (
    <div className="flex h-full min-h-0 w-full flex-1 flex-col gap-3 p-4 @md:p-5">
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {['Tous', 'Nouveautés', 'Promotions', 'Accessoires'].map((c, i) => (
          <span
            key={c}
            className={`rounded-full px-2.5 py-1 text-[11px] ${i === 0
              ? 'bg-primary text-primary-foreground'
              : 'border border-border text-muted-foreground'
              }`}
          >
            {c}
          </span>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-2 gap-3 @lg:grid-cols-4">
        {products.map(p => (
          <div
            key={p.name}
            className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-border bg-card"
          >
            <div className="relative min-h-15 flex-1 overflow-hidden bg-muted">
              <img
                src={p.image}
                alt={`Visuel temporaire ${p.name}`}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="shrink-0 p-2.5">
              <div className="truncate text-xs font-medium">{p.name}</div>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-sm font-semibold text-primary">{p.price}</span>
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

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 @lg:max-h-75 @lg:grid-cols-3">
        {['Starter', 'Pro', 'Entreprise'].map((p, i) => (
          <div
            key={p}
            className={`flex flex-col rounded-xl border p-4 ${i === 1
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
              className={`mt-3 rounded-lg py-1.5 text-center text-xs font-medium ${i === 1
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

function PortfolioContent() {
  const projects = [
    { name: 'Aurora Studio', tag: 'Identité visuelle', tone: 'from-primary/30 via-primary/10 to-transparent' },
    { name: 'Nova Mobile', tag: 'Application iOS', tone: 'from-accent/30 via-accent/10 to-transparent' },
    { name: 'Kanso Editorial', tag: 'Direction artistique', tone: 'from-primary/20 via-muted to-transparent' },
    { name: 'Atlas System', tag: 'Design system', tone: 'from-accent/25 via-primary/10 to-transparent' },
  ]
  return (
    <div className="flex h-full min-h-0 w-full flex-1 flex-col gap-3 p-4 @md:p-6">
      <div className="flex shrink-0 items-end justify-between gap-3">
        <div>
          <div className="text-[11px] uppercase tracking-widest text-primary">Portfolio</div>
          <h3 className="text-lg font-bold tracking-tight @md:text-2xl">Projets sélectionnés</h3>
        </div>
        <span className="hidden rounded-full border border-border px-3 py-1 text-[11px] text-muted-foreground @md:inline-block">
          2024 — 2026
        </span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 @md:grid-cols-2">
        {projects.map((p, idx) => (
          <div
            key={p.name}
            className={`group flex min-h-27.5 flex-col justify-between rounded-xl border border-border bg-card p-3 overflow-hidden relative ${idx === 0 ? '@md:col-span-2' : ''
              }`}
          >
            <div className={`pointer-events-none absolute inset-0 bg-linear-to-br ${p.tone}`} />
            <div className="relative z-10 flex items-center justify-between">
              <span className="rounded-full bg-background/80 px-2 py-0.5 text-[10px] font-medium text-foreground border border-border">
                {p.tag}
              </span>
              <span className="text-xs text-muted-foreground">↗</span>
            </div>
            <div className="relative z-10 mt-6">
              <div className="text-base font-bold tracking-tight @md:text-lg">{p.name}</div>
              <div className="text-[11px] text-muted-foreground">Étude de cas · 2025</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DocsContent() {
  const toc = ['Introduction', 'Installation', 'Authentification', 'Endpoints', 'Webhooks']
  return (
    <div className="flex h-full min-h-0 w-full flex-1 gap-4 p-4 @md:p-5">
      <aside className="hidden w-36 shrink-0 flex-col gap-2 border-r border-border pr-3 @md:flex">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Sommaire
        </div>
        <ul className="space-y-1 text-xs">
          {toc.map((item, i) => (
            <li
              key={item}
              className={`rounded px-2 py-1 ${i === 0 ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground'
                }`}
            >
              {item}
            </li>
          ))}
        </ul>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3">
        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] text-primary">GET</span>
          <code className="truncate font-mono text-xs text-foreground">/api/v1/components</code>
        </div>
        <h3 className="shrink-0 text-base font-bold @md:text-xl">Authentification</h3>
        <p className="shrink-0 text-xs text-muted-foreground">
          Toutes les requêtes nécessitent un en-tête <code className="font-mono text-foreground">Authorization</code>.
        </p>

        <div className="min-h-0 flex-1 overflow-hidden rounded-lg border border-border bg-muted/50 p-3 font-mono text-[11px] leading-5 text-foreground">
          <div className="text-muted-foreground"># Exemple de requête</div>
          <div>curl https://api.navkit.dev/v1/navbars \</div>
          <div className="pl-4">-H "Authorization: Bearer sk_live_..." \</div>
          <div className="pl-4">-H "Accept: application/json"</div>
        </div>

        <div className="hidden shrink-0 rounded-lg border border-primary/30 bg-primary/5 p-2.5 text-[11px] text-muted-foreground @lg:block">
          <strong className="text-foreground">Astuce :</strong> utilisez la pagination <code className="font-mono">?page=2</code> pour parcourir le catalogue.
        </div>
      </div>
    </div>
  )
}

function SocialContent() {
  const posts = [
    { author: 'Camille R.', handle: '@camille', time: '2 min', text: 'Nouveau composant Sidebar publié, avec support clavier complet et thème sombre.', likes: 42, replies: 8 },
    { author: 'Yanis M.', handle: '@yanis', time: '18 min', text: 'Astuce : les container queries changent vraiment la donne pour les aperçus intégrés.', likes: 27, replies: 4 },
    { author: 'Nora L.', handle: '@nora', time: '1 h', text: 'Quelqu’un a testé le mega-menu sur tablette ? Le mien reste fluide à 768px.', likes: 15, replies: 6 },
  ]
  return (
    <div className="flex h-full min-h-0 w-full flex-1 flex-col gap-3 p-4 @md:p-5">
      <div className="flex shrink-0 items-center justify-between">
        <h3 className="text-base font-bold @md:text-lg">Fil d’actualité</h3>
        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
          Communauté
        </span>
      </div>

      <div className="min-h-0 flex-1 space-y-2.5 overflow-hidden">
        {posts.map(p => (
          <article key={p.handle} className="rounded-xl border border-border bg-card p-3">
            <div className="flex items-start gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                {p.author.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="font-semibold">{p.author}</span>
                  <span className="text-muted-foreground">{p.handle}</span>
                  <span className="text-muted-foreground">· {p.time}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{p.text}</p>
                <div className="mt-2 flex items-center gap-4 text-[11px] text-muted-foreground">
                  <span>♥ {p.likes}</span>
                  <span>💬 {p.replies}</span>
                  <span>↗ Partager</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

function MediaContent() {
  return (
    <div className="flex h-full min-h-0 w-full flex-1 flex-col gap-3 p-4 @md:p-5">
      <div className="relative flex min-h-37.5 flex-1 items-center justify-center overflow-hidden rounded-xl border border-border bg-linear-to-br from-primary/30 via-accent/20 to-muted">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-background/90 shadow-md">
          <span className="ml-0.5 text-sm text-primary">▶</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent p-3">
          <div className="text-xs font-semibold text-white">Épisode 04 — Navigation sans friction</div>
          <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/25">
            <div className="h-full w-1/3 rounded-full bg-primary" />
          </div>
        </div>
      </div>

      <div className="grid shrink-0 grid-cols-2 gap-2.5 @md:grid-cols-3">
        {['Épisode 03', 'Épisode 02', 'Épisode 01'].map((e, i) => (
          <div key={e} className="flex items-center gap-2 rounded-lg border border-border bg-card p-2">
            <div className="flex h-10 w-14 shrink-0 items-center justify-center rounded bg-muted text-[10px] text-muted-foreground">
              ▶
            </div>
            <div className="min-w-0">
              <div className="truncate text-xs font-medium">{e}</div>
              <div className="text-[10px] text-muted-foreground">{12 + i * 3} min</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function CrmContent() {
  const rows = [
    { company: 'Acme Corp', contact: 'Sarah Klein', status: 'Gagné', amount: '4 200 €', tone: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' },
    { company: 'Globex', contact: 'Marc Dubois', status: 'En cours', amount: '2 850 €', tone: 'bg-amber-500/15 text-amber-600 dark:text-amber-400' },
    { company: 'Initech', contact: 'Léa Martin', status: 'Gagné', amount: '7 100 €', tone: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' },
    { company: 'Umbrella', contact: 'Paul R.', status: 'Perdu', amount: '1 900 €', tone: 'bg-destructive/15 text-destructive' },
  ]
  return (
    <div className="flex h-full min-h-0 w-full flex-1 flex-col gap-3 p-4 @md:p-5">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold @md:text-lg">Pipeline commercial</h3>
          <p className="text-[11px] text-muted-foreground">Suivi des opportunités en cours</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rounded-md border border-border px-2 py-1 text-[11px] text-muted-foreground">Filtrer</span>
          <span className="rounded-md bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground">+ Opportunité</span>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-border bg-card">
        <div className="grid grid-cols-[1.4fr_1fr_auto] gap-2 border-b border-border bg-muted/40 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground @md:grid-cols-[1.4fr_1fr_auto_auto]">
          <span>Entreprise</span>
          <span className="hidden @md:block">Contact</span>
          <span>Statut</span>
          <span className="text-right">Montant</span>
        </div>
        <div className="divide-y divide-border">
          {rows.map(r => (
            <div
              key={r.company}
              className="grid grid-cols-[1.4fr_1fr_auto] items-center gap-2 px-3 py-2.5 text-xs @md:grid-cols-[1.4fr_1fr_auto_auto]"
            >
              <span className="truncate font-medium">{r.company}</span>
              <span className="hidden truncate text-muted-foreground @md:block">{r.contact}</span>
              <span className={`w-fit rounded-full px-2 py-0.5 text-[10px] font-medium ${r.tone}`}>
                {r.status}
              </span>
              <span className="text-right font-semibold">{r.amount}</span>
            </div>
          ))}
        </div>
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


function HeroDarkContent() {
  return (
    <div className="flex h-full min-h-full flex-1 flex-col justify-center gap-4 bg-linear-to-br from-zinc-900 via-zinc-800 to-primary/30 px-5 py-6 text-white @md:px-10">
      <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] text-white/80 backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        Hero sombre
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-white @md:text-3xl">
        Hero sombre pour tester les headers transparents
      </h2>
      <p className="max-w-xl text-sm text-white/70">
        Faites défiler pour observer la barre passer d’un fond transparent à un fond solide.
      </p>
      <div className="flex flex-wrap gap-2">
        <span className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-900">Commencer</span>
        <span className="rounded-lg border border-white/20 px-4 py-2 text-sm text-white/90">Documentation</span>
      </div>
    </div>
  )
}

function LongContent() {
  return (
    <div className="space-y-6 p-4 @md:p-6">
      <section className="space-y-2">
        <div className="text-[11px] uppercase tracking-wider text-primary">Section 01</div>
        <h2 className="text-xl font-bold tracking-tight @md:text-2xl">
          Page longue pour tester les barres au scroll
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Faites défiler cette zone pour observer les barres qui se cachent, se replient ou
          deviennent opaques.
        </p>
      </section>

      {[1, 2, 3, 4, 5].map(i => (
        <section key={i} className="space-y-3 rounded-xl border border-border bg-card p-5">
          <h3 className="text-base font-semibold">Bloc de contenu #{i}</h3>
          <p className="text-sm text-muted-foreground">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vel sem vel arcu
            dignissim fermentum. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.
          </p>
          <p className="text-sm text-muted-foreground">
            Nullam quis risus eget urna mollis ornare vel eu leo. Cras mattis consectetur purus sit
            amet fermentum. Aenean lacinia bibendum nulla sed consectetur.
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1 @md:grid-cols-3">
            {['Point clé', 'Second point', 'Troisième'].map(k => (
              <div
                key={k}
                className="rounded-lg border border-border bg-muted/40 p-2 text-xs text-muted-foreground"
              >
                {k}
              </div>
            ))}
          </div>
        </section>
      ))}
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
    case 'portfolio':
      return <PortfolioContent />
    case 'docs':
      return <DocsContent />
    case 'social':
      return <SocialContent />
    case 'media':
      return <MediaContent />
    case 'crm':
      return <CrmContent />
    case 'blank':
      return <BlankContent />
    case 'hero-dark':
      return <HeroDarkContent />
    case 'long':
      return <LongContent />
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
  const renderContent = () => <SectionContent section={section} />

  const scrollable = children =>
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

  if (layout === 'shell') {
  return (
    <div className={rootClass}>
      {Component ? (
        <Component>{renderContent()}</Component>
      ) : (
        scrollable(renderContent())
      )}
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
        <div className="h-full w-full pt-14">{scrollable(renderContent())}</div>
        <div className="absolute inset-x-0 top-2 z-30 flex justify-center px-3">
          <div className="w-full max-w-2xl">{Component ? <Component /> : null}</div>
        </div>
      </div>
    )
  }

  if (layout === 'scroll-top') {
    return (
      <div className={rootClass}>
        <ScrollArea className="h-full w-full">
          <div className="flex min-h-full w-full flex-col">
            {Component ? <Component /> : null}
            <div className="flex-1">{renderContent()}</div>
          </div>
        </ScrollArea>
      </div>
    )
  }

  if (layout === 'hero-overlay') {
    return (
      <div className={rootClass}>
        <ScrollArea className="h-full w-full">
          <div>{renderContent()}</div>
        </ScrollArea>
        <div className="absolute inset-x-0 top-0 z-30">
          {Component ? <Component /> : null}
        </div>
      </div>
    )
  }

  if (overlay) {
    return (
      <div className={rootClass}>
        <div className="h-full w-full pt-16">{scrollable(renderContent())}</div>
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