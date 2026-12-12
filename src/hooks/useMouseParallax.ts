import { useEffect, useState } from 'react'

export type ParallaxPoint = { x: number; y: number }

/**
 * Smooth normalized mouse position in [-1, 1] for 3D parallax / tilt.
 */
export function useMouseParallax(strength = 1) {
  const [target, setTarget] = useState<ParallaxPoint>({ x: 0, y: 0 })
  const [point, setPoint] = useState<ParallaxPoint>({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = ((e.clientX / window.innerWidth) * 2 - 1) * strength
      const y = ((e.clientY / window.innerHeight) * 2 - 1) * strength
      setTarget({ x, y })
    }

    const onLeave = () => setTarget({ x: 0, y: 0 })

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [strength])

  useEffect(() => {
    let frame = 0
    const tick = () => {
      setPoint((prev) => {
        const nx = prev.x + (target.x - prev.x) * 0.08
        const ny = prev.y + (target.y - prev.y) * 0.08
        if (Math.abs(nx - prev.x) < 0.0005 && Math.abs(ny - prev.y) < 0.0005) {
          return prev
        }
        return { x: nx, y: ny }
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target])

  return point
}
