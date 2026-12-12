import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { Suspense, useRef } from 'react'
import type { Group } from 'three'
import { ToothModel, Pedestal, HoloRings, ShieldBadge } from '../three/models'

function AboutGroup() {
  const ref = useRef<Group>(null)
  useFrame((s) => {
    if (!ref.current) return
    ref.current.rotation.y = s.clock.elapsedTime * 0.25
  })
  return (
    <group ref={ref} position={[0, 0.1, 0]} scale={0.85}>
      <ToothModel holographic scale={0.9} />
      <Pedestal />
      <HoloRings />
      <group position={[1.1, 0.6, 0.2]}>
        <ShieldBadge scale={0.55} />
      </group>
      <Sparkles count={28} scale={3.5} size={2} speed={0.25} color="#93c5fd" />
    </group>
  )
}

export default function AboutScene() {
  return (
    <div className="about-canvas">
      <Canvas
        camera={{ position: [0, 0.3, 4], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.45} />
          <directionalLight position={[3, 4, 2]} intensity={1.1} />
          <pointLight position={[-2, 1, 1]} color="#2563eb" intensity={1.2} />
          <AboutGroup />
          <Environment preset="city" environmentIntensity={0.4} />
          <EffectComposer>
            <Bloom luminanceThreshold={0.4} intensity={1.1} mipmapBlur />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
