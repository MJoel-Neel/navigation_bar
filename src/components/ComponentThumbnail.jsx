import { useEffect, useRef, useState } from 'react'

/**
 * Miniature vivante d’un composant de navigation.
 * Rend le composant dans une largeur de conception fixe (designWidth),
 * puis l’échelle pour remplir exactement le cadre disponible.
 */
export default function ComponentThumbnail({
  component: Comp,
  designWidth = 1200,
  className = 'h-36 w-full',
}) {
  const outerRef = useRef(null)
  const [dims, setDims] = useState({ scale: 0.3, innerHeight: 480 })

  useEffect(() => {
    const el = outerRef.current
    if (!el) return

    const update = () => {
      const w = el.clientWidth
      const h = el.clientHeight || 144
      if (w <= 0) return
      const scale = w / designWidth
      setDims({ scale, innerHeight: h / scale })
    }

    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [designWidth])

  return (
    <div
      ref={outerRef}
      className={`relative overflow-hidden bg-muted/40 ${className}`}
    >
      <div
        className="pointer-events-none absolute left-0 top-0 origin-top-left"
        style={{
          width: designWidth,
          height: dims.innerHeight,
          transform: `scale(${dims.scale})`,
        }}
      >
        <Comp />
      </div>
    </div>
  )
}