import { useEffect, useRef, useState } from 'react'
import DemoStage from './DemoStage.jsx'

export default function ComponentThumbnail({
  component,
  designWidth = 1000,
  designHeight = 560,
  section = 'hero',
  layout = 'top',
  overlay = false,
  className = 'h-44 w-full',
}) {
  const outerRef = useRef(null)
  const [scale, setScale] = useState(0.3)

  useEffect(() => {
    const el = outerRef.current
    if (!el) return

    const update = () => {
      const w = el.clientWidth
      const h = el.clientHeight || 176
      if (w <= 0 || h <= 0) return
      setScale(Math.min(w / designWidth, h / designHeight))
    }

    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [designWidth, designHeight])

  const scaledW = designWidth * scale
  const scaledH = designHeight * scale

  return (
    <div
      ref={outerRef}
      className={`pointer-events-none relative flex select-none items-center justify-center overflow-hidden bg-muted/30 ${className}`}
      aria-hidden="true"
    >
      <div
        className="relative overflow-hidden rounded-md border border-border/70 bg-background shadow-sm"
        style={{ width: scaledW, height: scaledH }}
      >
        <div
          className="absolute left-0 top-0 origin-top-left @container"
          style={{
            width: designWidth,
            height: designHeight,
            transform: `scale(${scale})`,
          }}
        >
          <DemoStage
            Component={component}
            layout={layout}
            overlay={overlay}
            section={section}
            thumbnail
          />
        </div>
      </div>
    </div>
  )
}