import { Component, useEffect, useState } from 'react'
import {
  Maximize2,
  Monitor,
  RotateCcw,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react'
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
  const PreviewComp = component.component

  const [device, setDevice] = useState('desktop')
  const [section, setSection] = useState(component.thumbnailSection || 'hero')
  const [fullscreen, setFullscreen] = useState(false)
  const [resetKey, setResetKey] = useState(0)

  // Réinitialise la scène quand on change de composant
  useEffect(() => {
    setSection(component.thumbnailSection || 'hero')
    setResetKey(k => k + 1)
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
      className="preview-stage @container relative mx-auto w-full overflow-hidden rounded-xl border border-border bg-background shadow-inner"
      style={{
        width: device === 'desktop' ? '100%' : d.width,
        maxWidth: '100%',
        height: fullscreen ? 'calc(100vh - 8.5rem)' : d.height,
        maxHeight: fullscreen ? 'calc(100vh - 8.5rem)' : '72vh',
      }}
    >
      <PreviewErrorBoundary key={resetKey}>
        <DemoStage
          Component={PreviewComp}
          layout={layout}
          overlay={overlay}
          section={section}
        />
      </PreviewErrorBoundary>
    </div>
  )

  return (
    <div className="space-y-4">
      {/* Barre d'outils responsive */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 text-card-foreground sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
          {/* Formats */}
          <div
            className="grid w-full grid-cols-3 overflow-hidden rounded-lg border border-border sm:flex sm:w-auto"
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
                  'inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3',
                  device === dev.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-background text-muted-foreground hover:text-foreground'
                )}
              >
                <dev.icon className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">{dev.label}</span>
              </button>
            ))}
          </div>

          {/* Scène de démo */}
          <Select value={section} onValueChange={setSection}>
            <SelectTrigger
              className="h-9 w-full text-xs sm:w-[190px]"
              aria-label="Scène de démonstration"
            >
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

          <Button
            variant="outline"
            size="sm"
            className="w-full sm:w-auto"
            onClick={() => setResetKey(k => k + 1)}
          >
            <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
            Réinitialiser
          </Button>
        </div>

        <Button
          size="sm"
          className="w-full sm:w-auto"
          onClick={() => setFullscreen(f => !f)}
        >
          <Maximize2 className="mr-1.5 h-3.5 w-3.5" />
          {fullscreen ? 'Réduire' : 'Plein écran'}
        </Button>
      </div>

      {fullscreen ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-background p-2 sm:p-4">
          <div className="mx-auto mb-2 flex w-full max-w-6xl items-center justify-between gap-2 sm:mb-3">
            <span className="truncate text-sm font-medium">{componentName}</span>
            <Button size="sm" variant="outline" onClick={() => setFullscreen(false)}>
              <X className="mr-1.5 h-3.5 w-3.5" /> Fermer
            </Button>
          </div>

          <div className="flex min-h-0 flex-1 justify-center overflow-hidden">
            {stage}
          </div>
        </div>
      ) : (
        <Card>
          <CardContent className="p-2.5 sm:p-4">
            <div className="flex w-full justify-center overflow-hidden">{stage}</div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}