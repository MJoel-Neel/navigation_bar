import { useEffect, useRef, useState } from 'react'

/**
 * Détecte le scroll dans l'aperçu (ScrollArea) ou dans la fenêtre.
 * Retourne { ref, scrolled, direction }.
 */
export function useScrollState() {
  const ref = useRef(null)
  const [state, setState] = useState({ scrolled: false, direction: 'up' })
  const lastY = useRef(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    function findScrollTarget() {
      // 1) Plus proche ancêtre scrollable
      let p = el.parentElement
      while (p && p !== document.documentElement) {
        const s = getComputedStyle(p)
        if (/(auto|scroll)/.test(s.overflowY)) return p
        p = p.parentElement
      }

      // 2) Fallback : viewport du ScrollArea de l'aperçu
      const stage = el.closest('.preview-stage')
      if (stage) {
        const candidates = stage.querySelectorAll(
          '[data-slot="scroll-area-viewport"], [data-radix-scroll-area-viewport]'
        )
        for (const c of candidates) {
          const s = getComputedStyle(c)
          if (/(auto|scroll)/.test(s.overflowY)) return c
        }
      }

      return null
    }

    const scrollTarget = findScrollTarget()
    const target = scrollTarget || window

    function getY() {
      if (scrollTarget) return scrollTarget.scrollTop
      return window.scrollY || document.documentElement.scrollTop
    }

    function onScroll() {
      const y = getY()
      const delta = y - lastY.current
      lastY.current = y

      setState(prev => {
        const scrolled = y > 20
        let direction = prev.direction
        if (delta > 2) direction = 'down'
        else if (delta < -2) direction = 'up'
        if (prev.scrolled === scrolled && prev.direction === direction) return prev
        return { scrolled, direction }
      })
    }

    target.addEventListener('scroll', onScroll, { passive: true })
    return () => target.removeEventListener('scroll', onScroll)
  }, [])

  return { ref, ...state }
}