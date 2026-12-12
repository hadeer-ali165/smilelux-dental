import type { CSSProperties, ReactNode } from 'react'
import { useMouseParallax } from '../hooks/useMouseParallax'

type Props = {
  children: ReactNode
  className?: string
  /** Max rotateX/Y in degrees */
  maxTilt?: number
  /** Extra translate depth in px */
  depth?: number
  /** Invert axis (e.g. for mirrored layouts) */
  invert?: boolean
  style?: CSSProperties
}

/** Applies smooth mouse-driven 3D tilt so the site feels interactive / spatial. */
export default function MouseTilt({
  children,
  className,
  maxTilt = 10,
  depth = 18,
  invert = false,
  style,
}: Props) {
  const { x, y } = useMouseParallax()
  const dir = invert ? -1 : 1
  const rotateY = x * maxTilt * dir
  const rotateX = -y * maxTilt
  const translateX = x * depth * dir
  const translateY = y * (depth * 0.45)

  return (
    <div
      className={className}
      style={{
        ...style,
        transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${translateX}px, ${translateY}px, 0)`,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        transition: 'transform 0.05s linear',
      }}
    >
      {children}
    </div>
  )
}
