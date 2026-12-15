import { Component, useEffect, useState } from 'react'
import { Monitor, Tablet, Smartphone, Maximize2, RotateCcw, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import DemoStage, { DEMO_SECTIONS } from './DemoStage.jsx'

class PreviewErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }
  static getDerivedStateFromError(error) {
    return { error }
  }
  render() {
    if (this.state.error) {
      return (
        <div className="m-4 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
          Erreur de rendu : {this.state.error.message}
        </div>
      )
    }
    return this.props.children
  }
}

const DEVICES = [
  { id: 'desktop', label: 'Desktop', icon: Monitor, width: '100%', height: 560 },
  { id: 'tablet', label: 'Tablette', icon: Tablet, width: 768, height: 620 },
  { id: 'mobile', label: 'Mobile', icon: Smartphone, width: 390, height: 680 },
]

export default function PreviewFrame({ component, componentName }) {
  const Comp = component.component
  const [device, setDevice] = useState('desktop')
  const [section, setSection] = useState(component.thumbnailSection || 'hero')
  const [fullscreen, setFullscreen] = useState(false)
  const [key, setKey] = useState(0)

  // Réinitialise si on change de composant
  useEffect(() => {
    setSection(component.thumbnailSection || 'hero')
    setKey(k => k + 1)
  }, [component.id, component.thumbnailSection])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape' && fullscreen) setFullscreen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [fullscreen])

  const d = DEVICES.find(x => x.id === device) || DEVICES[0]

  const layout =
    component.demoLayout ||
    (component.position === 'Left'
      ? 'sidebar'
      : component.position === 'Bottom'
      ? 'bottom'
      : component.position === 'Floating'
      ? 'floating-top'
      : 'top')

  const overlay = Boolean(component.demoOverlay)

  const stage = (
    <div
      className="preview-stage @container relative mx-auto overflow-hidden rounded-xl border border-border bg-background shadow-inner"
      style={{
        width: device === 'desktop' ? '100%' : d.width,
        maxWidth: '100%',
        height: fullscreen ? 'calc(100vh - 8rem)' : d.height,
      }}
    >
      <PreviewErrorBoundary key={key}>
        <DemoStage
          Component={Comp}
          layout={layout}
          overlay={overlay}
          section={section}
        />
      </PreviewErrorBoundary>
    </div>
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-3 text-card-foreground">
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex overflow-hidden rounded-lg border border-border"
            role="group"
            aria-label="Format d’écran"
          >
            {DEVICES.map(dev => (
              <button
                key={dev.id}
                type="button"
                onClick={() => setDevice(dev.id)}
                aria-pressed={device === dev.id}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors',
                  device === dev.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-background text-muted-foreground hover:text-foreground'
                )}
              >
                <dev.icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{dev.label}</span>
              </button>
            ))}
          </div>

          <Select value={section} onValueChange={setSection}>
            <SelectTrigger className="h-8 w-[180px] text-xs">
              <SelectValue placeholder="Scène de démo" />
            </SelectTrigger>
            <SelectContent>
              {DEMO_SECTIONS.map(s => (
                <SelectItem key={s.id} value={s.id} className="text-xs">
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="outline" size="sm" onClick={() => setKey(k => k + 1)}>
            <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
            Réinitialiser
          </Button>
        </div>

        <Button size="sm" onClick={() => setFullscreen(f => !f)}>
          <Maximize2 className="mr-1.5 h-3.5 w-3.5" />
          {fullscreen ? 'Réduire' : 'Plein écran'}
        </Button>
      </div>

      {fullscreen ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-background p-4">
          <div className="mx-auto mb-3 flex w-full max-w-6xl items-center justify-between">
            <span className="text-sm font-medium">{componentName}</span>
            <Button size="sm" variant="outline" onClick={() => setFullscreen(false)}>
              <X className="mr-1.5 h-3.5 w-3.5" /> Fermer
            </Button>
          </div>
          <div className="flex min-h-0 flex-1 justify-center">{stage}</div>
        </div>
      ) : (
        <Card>
          <CardContent className="p-4">
            <div className="flex justify-center">{stage}</div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}