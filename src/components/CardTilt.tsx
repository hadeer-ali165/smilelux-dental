import { useRef, useState, type ReactNode, type MouseEvent, type CSSProperties } from 'react'

type Props = {
  children: ReactNode
  className?: string
  href?: string
  maxTilt?: number
}

/** Per-card 3D tilt that follows the cursor over the element. */
export default function CardTilt({
  children,
  className,
  href,
  maxTilt = 9,
}: Props) {
  const ref = useRef<HTMLAnchorElement | HTMLDivElement | null>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMove = (e: MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    setTilt({
      x: (0.5 - py) * maxTilt * 2,
      y: (px - 0.5) * maxTilt * 2,
    })
  }

  const onLeave = () => setTilt({ x: 0, y: 0 })

  const style: CSSProperties = {
    transform: `perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(0)`,
    transition: 'transform 0.18s ease-out',
    transformStyle: 'preserve-3d',
  }

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={className}
        style={style}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {children}
      </a>
    )
  }

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={className}
      style={style}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </div>
  )
}
