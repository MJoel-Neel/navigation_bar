import { useState } from 'react'

export default function CodeViewer({ files }) {
  const [active, setActive] = useState(files[0]?.name)
  const [copied, setCopied] = useState(false)
  const current = files.find(f => f.name === active) || files[0]

  async function copy() {
    try {
      await navigator.clipboard.writeText(current.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {}
  }

  return (
    <section className="bg-slate-950 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-800">
        <div className="flex" role="tablist">
          {files.map(f => (
            <button key={f.name} type="button" role="tab" aria-selected={active === f.name}
              onClick={() => setActive(f.name)}
              className={`px-4 py-2.5 text-sm ${active === f.name ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-white'}`}>
              {f.name}
            </button>
          ))}
        </div>
        <button type="button" onClick={copy} className="px-3 py-2 text-sm text-slate-300 hover:text-white">
          {copied ? 'Copié' : 'Copier'}
        </button>
      </div>
      <pre className="p-4 text-sm overflow-auto text-slate-100 max-h-[600px]"><code>{current.content}</code></pre>
    </section>
  )
}