import { Component, useEffect, useState } from 'react'
import { Monitor, Tablet, Smartphone, Maximize2, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

class PreviewErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { error: null } }
  static getDerivedStateFromError(error) { return { error } }
  render() {
    if (this.state.error) {
      return (
        <div className="m-4 rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
          Erreur de rendu : {this.state.error.message}
        </div>
      )
    }
    return this.props.children
  }
}

const DEVICES = [
  { id: 'desktop', label: 'Desktop', icon: Monitor, width: '100%', height: 520 },
  { id: 'tablet', label: 'Tablette', icon: Tablet, width: 768, height: 560 },
  { id: 'mobile', label: 'Mobile', icon: Smartphone, width: 390, height: 620 },
]

export default function PreviewFrame({ component, componentName }) {
  const [device, setDevice] = useState('desktop')
  const [fullscreen, setFullscreen] = useState(false)
  const [key, setKey] = useState(0)

  const d = DEVICES.find(x => x.id === device) || DEVICES[0]
  const PreviewComp = component

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && fullscreen) setFullscreen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [fullscreen])

  const stage = (
    <div
      className="preview-stage relative overflow-x-hidden overflow-y-auto rounded-lg border bg-muted/30"
      style={{
        height: fullscreen ? 'calc(100vh - 8rem)' : d.height,
        width: device === 'desktop' ? '100%' : d.width,
        maxWidth: '100%',
      }}
    >
      <div className="min-h-full">
        <PreviewErrorBoundary key={key}>
          <PreviewComp />
        </PreviewErrorBoundary>
      </div>
    </div>
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Tabs value={device} onValueChange={setDevice}>
            <TabsList>
              {DEVICES.map(dev => (
                <TabsTrigger key={dev.id} value={dev.id} className="gap-1.5">
                  <dev.icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{dev.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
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
        <div className="fixed inset-0 z-50 flex flex-col items-center bg-background/95 p-4 backdrop-blur">
          <div className="mb-3 flex w-full max-w-6xl items-center justify-between">
            <span className="text-sm font-medium">{componentName}</span>
            <Button size="sm" variant="outline" onClick={() => setFullscreen(false)}>Fermer</Button>
          </div>
          {stage}
        </div>
      ) : (
        <Card>
          <CardContent className="p-4">
            <div className="flex justify-center overflow-x-hidden">{stage}</div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}