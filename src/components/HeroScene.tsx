import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, ContactShadows, Float, Sparkles, useGLTF } from '@react-three/drei'
import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react'
import type { Group } from 'three'
import {
  ToothModel,
  Pedestal,
  HoloRings,
  DentalMirror,
  DentalProbe,
} from '../three/models'

const GLB_URL = '/models/tooth.glb'

class ToothErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('Hero tooth GLB failed, using procedural model.', error, info)
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}

function GlbTooth({ scale = 0.85 }: { scale?: number }) {
  const { scene } = useGLTF(GLB_URL)
  const clone = useMemo(() => {
    const c = scene.clone(true)
    c.traverse((obj) => {
      const mesh = obj as { isMesh?: boolean; castShadow?: boolean; receiveShadow?: boolean }
      if (mesh.isMesh) {
        mesh.castShadow = true
        mesh.receiveShadow = true
      }
    })
    return c
  }, [scene])

  return <primitive object={clone} scale={scale} position={[0, 0.15, 0]} />
}

function ProceduralTooth() {
  return (
    <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.4}>
      <group scale={1.15}>
        <ToothModel scale={1} holographic={false} />
        <HoloRings />
        <Pedestal />
        <DentalMirror position={[-0.58, 0.26, 0.2]} />
        <DentalProbe position={[0.58, 0.14, 0.14]} />
      </group>
    </Float>
  )
}

async function glbExists(): Promise<boolean> {
  try {
    const res = await fetch(GLB_URL, {
      method: 'GET',
      headers: { Range: 'bytes=0-3' },
    })
    if (!res.ok) return false
    const type = res.headers.get('content-type') || ''
    if (type.includes('text/html')) return false
    const buf = await res.arrayBuffer()
    const bytes = new Uint8Array(buf)
    // GLB magic header: glTF
    return (
      bytes.length >= 4 &&
      bytes[0] === 0x67 &&
      bytes[1] === 0x6c &&
      bytes[2] === 0x54 &&
      bytes[3] === 0x46
    )
  } catch {
    return false
  }
}

function HeroToothAsset() {
  const [mode, setMode] = useState<'loading' | 'glb' | 'procedural'>('loading')

  useEffect(() => {
    let alive = true
    glbExists().then((ok) => {
      if (alive) setMode(ok ? 'glb' : 'procedural')
    })
    return () => {
      alive = false
    }
  }, [])

  if (mode === 'loading') return <ProceduralTooth />

  if (mode === 'glb') {
    return (
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.28}>
        <group scale={1.2}>
          <ToothErrorBoundary fallback={<ToothModel scale={1} />}>
            <Suspense fallback={<ToothModel scale={1} />}>
              <GlbTooth scale={1.05} />
            </Suspense>
          </ToothErrorBoundary>
          <HoloRings />
          <Pedestal />
          <DentalMirror position={[-0.58, 0.26, 0.2]} />
          <DentalProbe position={[0.58, 0.14, 0.14]} />
        </group>
      </Float>
    )
  }

  return <ProceduralTooth />
}

/** Tooth stays still; rotates only while the user drags */
function DragRotateRig({ children }: { children: ReactNode }) {
  const ref = useRef<Group>(null)
  const dragging = useRef(false)
  const last = useRef({ x: 0, y: 0 })
  const rot = useRef({ x: 0.08, y: 0.35 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return
      const dx = e.clientX - last.current.x
      const dy = e.clientY - last.current.y
      last.current = { x: e.clientX, y: e.clientY }
      rot.current.y += dx * 0.008
      rot.current.x += dy * 0.006
      rot.current.x = Math.max(-0.85, Math.min(0.85, rot.current.x))
    }

    const onUp = () => {
      dragging.current = false
      document.body.style.cursor = ''
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.x += (rot.current.x - ref.current.rotation.x) * 0.18
    ref.current.rotation.y += (rot.current.y - ref.current.rotation.y) * 0.18
    // gentle idle float only — no mouse follow
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.035
  })

  return (
    <group
      ref={ref}
      onPointerDown={(e) => {
        e.stopPropagation()
        dragging.current = true
        last.current = { x: e.clientX, y: e.clientY }
        document.body.style.cursor = 'grabbing'
      }}
    >
      {/* larger invisible hit area so dragging is easy */}
      <mesh visible={false} position={[0, 0.1, 0]}>
        <sphereGeometry args={[1.55, 16, 16]} />
        <meshBasicMaterial />
      </mesh>
      {children}
    </group>
  )
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3.5, 4.5, 2.5]} intensity={1.75} castShadow />
      <pointLight position={[-2, 1.5, 2]} intensity={1.2} color="#60a5fa" />
      <pointLight position={[1.5, -0.2, 1.8]} intensity={0.8} color="#93c5fd" />
      <spotLight
        position={[0, 3.2, 1.2]}
        angle={0.45}
        penumbra={0.6}
        intensity={1.4}
        color="#dbeafe"
      />
    </>
  )
}

export default function HeroScene() {
  return (
    <div className="hero-canvas">
      <Canvas
        camera={{ position: [1.35, 0.22, 3.5], fov: 38 }}
        dpr={[1, 1.75]}
        shadows
        gl={{ alpha: true, antialias: true, premultipliedAlpha: false }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.toneMappingExposure = 1.2
        }}
      >
        <Suspense fallback={null}>
          <SceneLights />
          <Environment preset="city" environmentIntensity={0.6} />
          <DragRotateRig>
            <HeroToothAsset />
            <Sparkles
              count={52}
              scale={[3.8, 3.4, 3.8]}
              size={2.3}
              speed={0.3}
              color="#93c5fd"
              opacity={0.7}
            />
          </DragRotateRig>
          <ContactShadows
            position={[0, -1.15, 0]}
            opacity={0.48}
            scale={8}
            blur={2.6}
            far={3.5}
            color="#020617"
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
