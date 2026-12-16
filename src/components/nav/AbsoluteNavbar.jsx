import { ChevronRight, Terminal } from 'lucide-react'

export default function AbsoluteNavbar() {
  return (
    <nav aria-label="Navigation absolue" className="@container w-full border-b border-white/10 bg-black/40 text-white backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-6xl items-center gap-2 px-4 font-mono text-xs">
        <Terminal className="h-3.5 w-3.5 text-primary" />
        <span className="text-white/60">~/workspace</span>
        <ChevronRight className="h-3 w-3 text-white/40" />
        <a href="#" className="text-white hover:text-primary">accueil</a>
        <ChevronRight className="h-3 w-3 text-white/40" />
        <a href="#" className="text-white hover:text-primary">produits</a>
        <ChevronRight className="h-3 w-3 text-white/40" />
        <span className="font-medium">navbars</span>
      </div>
    </nav>
  )
}