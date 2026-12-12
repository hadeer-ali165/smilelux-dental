import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { Suspense } from 'react'
import {
  RotatingTooth,
  ImplantModel,
  BracesModel,
  WhiteningTray,
  ShieldBadge,
  ToothModel,
} from '../three/models'

type Kind = 'general' | 'ortho' | 'cosmetic' | 'implant' | 'whitening' | 'smile' | 'shield'

function Model({ kind }: { kind: Kind }) {
  switch (kind) {
    case 'ortho':
      return <BracesModel scale={0.95} />
    case 'implant':
      return <ImplantModel scale={1.1} />
    case 'whitening':
      return <WhiteningTray scale={1.1} />
    case 'shield':
      return <ShieldBadge scale={1.15} />
    case 'cosmetic':
      return <ToothModel scale={0.7} holographic />
    case 'smile':
      return <RotatingTooth scale={0.65} />
    default:
      return <RotatingTooth scale={0.7} />
  }
}

export default function MiniScene({ kind }: { kind: Kind }) {
  return (
    <div className="mini-canvas">
      <Canvas camera={{ position: [0, 0.2, 2.6], fov: 42 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[2, 3, 2]} intensity={1.2} />
          <pointLight position={[-1, 1, 1]} intensity={0.8} color="#3b82f6" />
          <Model kind={kind} />
          <Environment preset="city" environmentIntensity={0.35} />
        </Suspense>
      </Canvas>
    </div>
  )
}
