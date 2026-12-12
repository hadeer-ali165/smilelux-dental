import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import type { Points as PointsType } from 'three'
import * as THREE from 'three'

function Stars() {
  const ref = useRef<PointsType>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(900)
    for (let i = 0; i < 900; i++) arr[i] = (Math.random() - 0.5) * 10
    return arr
  }, [])

  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.04
      ref.current.rotation.x += dt * 0.01
    }
  })

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#60a5fa"
        size={0.035}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  )
}

export default function ParticlesBg() {
  return (
    <div className="particles-bg" aria-hidden>
      <Canvas camera={{ position: [0, 0, 3] }} dpr={[1, 1.4]}>
        <Suspense fallback={null}>
          <Stars />
        </Suspense>
      </Canvas>
    </div>
  )
}
