import { useMemo, useState } from 'react'
import { buildPreviewDoc } from '../lib/preview.js'

const DEVICES = [
  { id: 'desktop', label: 'Desktop', width: 1280, height: 720 },
  { id: 'tablet', label: 'Tablette', width: 768, height: 900 },
  { id: 'mobile', label: 'Mobile', width: 375, height: 720 },
]

export default function PreviewFrame({ source, componentName }) {
  const [device, setDevice] = useState('desktop')
  const [fullscreen, setFullscreen] = useState(false)
  const doc = useMemo(() => buildPreviewDoc(source, componentName), [source, componentName])
  const d = DEVICES.find(x => x.id === device)

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Taille de l’aperçu" className="flex rounded-lg border border-slate-200 bg-white">
          {DEVICES.map(dev => (
            <button key={dev.id} type="button" onClick={() => setDevice(dev.id)} aria-pressed={device === dev.id}
              className={`px-3 py-1.5 text-sm ${device === dev.id ? 'bg-slate-900 text-white' : 'text-slate-600'}`}>{dev.label}</button>
          ))}
        </div>
        <button type="button" onClick={() => setFullscreen(f => !f)}
          className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm text-slate-700 hover:bg-slate-50">
          {fullscreen ? 'Réduire' : 'Plein écran'}
        </button>
      </div>
      <div className={`bg-slate-100 rounded-xl border border-slate-200 p-4 overflow-auto ${fullscreen ? 'fixed inset-0 z-50 rounded-none' : ''}`}>
        <div className="mx-auto bg-white shadow-sm" style={{ width: d.width, maxWidth: '100%', height: fullscreen ? 'calc(100vh - 2rem)' : d.height }}>
          <iframe title={`Aperçu de ${componentName}`} srcDoc={doc} className="w-full h-full border-0" sandbox="allow-scripts allow-same-origin" />
        </div>
      </div>
    </section>
  )
}