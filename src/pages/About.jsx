export default function About() {
  return (
    <div className="prose max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-900">À propos de NavKit</h1>
      <p className="mt-4 text-slate-700">
        NavKit est une bibliothèque de composants de navigation web (Navbar, Header, Sidebar, Menu)
        destinée aux développeurs et designers qui souhaitent explorer, prévisualiser, copier et
        télécharger des composants React prêts à l’emploi.
      </p>
      <h2 className="text-xl font-semibold text-slate-900 mt-8">Objectifs</h2>
      <ul className="list-disc pl-5 mt-2 text-slate-700 space-y-1">
        <li>Offrir une bibliothèque de composants réellement utilisables.</li>
        <li>Permettre la prévisualisation interactive et responsive.</li>
        <li>Fournir le code source exact du composant affiché.</li>
        <li>Faciliter l’intégration via un téléchargement propre.</li>
      </ul>
      <h2 className="text-xl font-semibold text-slate-900 mt-8">Stack</h2>
      <p className="text-slate-700">React 18, Vite 5, React Router 6, Tailwind CSS 3, JSZip.</p>
    </div>
  )
}