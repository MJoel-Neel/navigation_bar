import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <p className="text-6xl font-bold text-slate-900">404</p>
      <h1 className="text-2xl font-semibold text-slate-900 mt-4">Page introuvable</h1>
      <p className="text-slate-600 mt-2">La page que vous cherchez n’existe pas ou a été déplacée.</p>
      <Link to="/" className="mt-6 inline-block px-5 py-2.5 rounded-lg bg-slate-900 text-white font-medium">Retour à l’accueil</Link>
    </div>
  )
}