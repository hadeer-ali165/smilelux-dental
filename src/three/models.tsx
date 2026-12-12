import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import type { Group, Mesh } from 'three'

function EnamelMaterial({ holographic = false }: { holographic?: boolean }) {
  if (holographic) {
    return (
      <meshPhysicalMaterial
        color="#f7fbff"
        roughness={0.16}
        metalness={0.1}
        clearcoat={1}
        clearcoatRoughness={0.08}
        sheen={0.5}
        sheenColor="#b8d9ff"
        emissive="#2563eb"
        emissiveIntensity={0.08}
        envMapIntensity={1.3}
      />
    )
  }

  return (
    <meshPhysicalMaterial
      color="#fbfcfe"
      roughness={0.2}
      metalness={0.04}
      clearcoat={1}
      clearcoatRoughness={0.12}
      sheen={0.4}
      sheenColor="#dbeafe"
      envMapIntensity={1.1}
    />
  )
}

/**
 * Clear molar silhouette built from an extruded tooth outline + cusps + roots.
 * Reads as a real tooth from every angle — not a lathe vase.
 */
export function ToothModel({
  scale = 1,
  position = [0, 0, 0] as [number, number, number],
  holographic = false,
}) {
  const bodyGeo = useMemo(() => {
    const shape = new THREE.Shape()
    // Front-view molar outline (crown → neck → twin roots)
    shape.moveTo(0, 1.05)
    shape.bezierCurveTo(0.22, 1.08, 0.48, 0.98, 0.58, 0.72)
    shape.bezierCurveTo(0.68, 0.48, 0.62, 0.22, 0.48, 0.08)
    shape.bezierCurveTo(0.4, 0.0, 0.36, -0.08, 0.34, -0.18)
    // right root
    shape.bezierCurveTo(0.42, -0.45, 0.48, -0.85, 0.32, -1.25)
    shape.bezierCurveTo(0.24, -1.38, 0.12, -1.32, 0.1, -1.1)
    shape.bezierCurveTo(0.08, -0.85, 0.06, -0.55, 0.0, -0.4)
    // left root
    shape.bezierCurveTo(-0.06, -0.55, -0.08, -0.85, -0.1, -1.1)
    shape.bezierCurveTo(-0.12, -1.32, -0.24, -1.38, -0.32, -1.25)
    shape.bezierCurveTo(-0.48, -0.85, -0.42, -0.45, -0.34, -0.18)
    shape.bezierCurveTo(-0.36, -0.08, -0.4, 0.0, -0.48, 0.08)
    shape.bezierCurveTo(-0.62, 0.22, -0.68, 0.48, -0.58, 0.72)
    shape.bezierCurveTo(-0.48, 0.98, -0.22, 1.08, 0, 1.05)

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.78,
      bevelEnabled: true,
      bevelThickness: 0.16,
      bevelSize: 0.14,
      bevelSegments: 10,
      curveSegments: 36,
    })
    geo.center()
    geo.computeVertexNormals()
    return geo
  }, [])

  const cuspPositions: [number, number, number, number][] = [
    [-0.22, 0.55, 0.22, 0.15],
    [0.22, 0.55, 0.22, 0.15],
    [-0.2, 0.52, -0.2, 0.14],
    [0.2, 0.52, -0.2, 0.14],
  ]

  return (
    <group position={position} scale={scale} rotation={[0.12, 0.4, -0.04]}>
      <mesh geometry={bodyGeo} castShadow receiveShadow>
        <EnamelMaterial holographic={holographic} />
      </mesh>

      {cuspPositions.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <sphereGeometry args={[r, 24, 24]} />
          <EnamelMaterial holographic={holographic} />
        </mesh>
      ))}

      {/* side volume pads so it reads as solid 3D from glancing angles */}
      <mesh position={[0, 0.15, 0.28]} scale={[0.72, 0.85, 0.35]} castShadow>
        <sphereGeometry args={[0.42, 28, 28]} />
        <EnamelMaterial holographic={holographic} />
      </mesh>
      <mesh position={[0, 0.15, -0.28]} scale={[0.72, 0.85, 0.35]} castShadow>
        <sphereGeometry args={[0.42, 28, 28]} />
        <EnamelMaterial holographic={holographic} />
      </mesh>
    </group>
  )
}

/** Billboard tooth using the generated photoreal molar */
export function ToothBillboard({
  scale = 1.8,
  position = [0, 0.15, 0] as [number, number, number],
}) {
  const texture = useTexture('/images/molar-tooth-3d.jpg')
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8

  // Knock out near-black background so it floats on the hero
  const material = useMemo(() => {
    const mat = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
    mat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <map_fragment>',
        /* glsl */ `
        #include <map_fragment>
        float luma = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
        diffuseColor.a *= smoothstep(0.04, 0.18, luma);
        `,
      )
    }
    return mat
  }, [texture])

  return (
    <mesh position={position} scale={scale} material={material}>
      <planeGeometry args={[1, 1.15]} />
    </mesh>
  )
}

export function Pedestal() {
  return (
    <group position={[0, -1.05, 0]} scale={0.78}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.42, 0.72, 64]} />
        <meshStandardMaterial
          color="#1d4ed8"
          emissive="#2563eb"
          emissiveIntensity={2.0}
          transparent
          opacity={0.8}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[0.26, 0.42, 64]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#3b82f6"
          emissiveIntensity={1.5}
          transparent
          opacity={0.65}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[0.26, 48]} />
        <meshStandardMaterial color="#0b1224" metalness={0.6} roughness={0.35} />
      </mesh>
      <pointLight position={[0, 0.35, 0]} intensity={2.0} color="#3b82f6" distance={3.2} />
    </group>
  )
}

export function HoloRings() {
  const ref = useRef<Group>(null)
  useFrame((_, dt) => {
    if (!ref.current) return
    ref.current.rotation.y += dt * 0.32
    ref.current.rotation.z = Math.sin(performance.now() * 0.0004) * 0.1
  })

  // Snug orbits around the tooth (like SmileLux hero)
  const rings = [
    { r: 0.62, tube: 0.009, rot: [1.32, 0.25, 0.08] as const, glow: 2.2 },
    { r: 0.8, tube: 0.008, rot: [1.12, 0.85, -0.12] as const, glow: 1.8 },
    { r: 0.98, tube: 0.007, rot: [1.5, 1.35, 0.22] as const, glow: 1.4 },
  ]

  return (
    <group ref={ref} position={[0, 0.2, 0]} scale={1}>
      {rings.map((ring) => (
        <mesh key={ring.r} rotation={ring.rot as unknown as [number, number, number]}>
          <torusGeometry args={[ring.r, ring.tube, 12, 128]} />
          <meshStandardMaterial
            color="#7dd3fc"
            emissive="#3b82f6"
            emissiveIntensity={ring.glow}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  )
}

export function DentalMirror({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.6} floatIntensity={0.45} rotationIntensity={0.28}>
      <group position={position} rotation={[0.35, -0.45, 0.25]} scale={0.48}>
        <mesh position={[0, 0.55, 0]}>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshStandardMaterial color="#dbeafe" metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.045, 1.2, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>
    </Float>
  )
}

export function DentalProbe({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.3} floatIntensity={0.4} rotationIntensity={0.3}>
      <group position={position} rotation={[-0.4, 0.5, -0.15]} scale={0.44}>
        <mesh>
          <cylinderGeometry args={[0.03, 0.04, 1.4, 12]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0.15, 0.75, 0]} rotation={[0, 0, -0.8]}>
          <cylinderGeometry args={[0.015, 0.02, 0.45, 8]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.15} />
        </mesh>
      </group>
    </Float>
  )
}

export function ImplantModel({ scale = 1 }: { scale?: number }) {
  const ref = useRef<Group>(null)
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.5
  })
  return (
    <group ref={ref} scale={scale}>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.22, 0.18, 0.35, 24]} />
        <meshPhysicalMaterial color="#f8fafc" roughness={0.2} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.1, 0.55, 16]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.4, 0]}>
        <coneGeometry args={[0.1, 0.35, 16]} />
        <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.3} />
      </mesh>
    </group>
  )
}

export function BracesModel({ scale = 1 }: { scale?: number }) {
  const ref = useRef<Group>(null)
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.4
  })
  return (
    <group ref={ref} scale={scale}>
      {[-0.45, -0.15, 0.15, 0.45].map((x) => (
        <mesh key={x} position={[x, 0, 0]}>
          <boxGeometry args={[0.22, 0.35, 0.18]} />
          <meshPhysicalMaterial color="#f1f5f9" roughness={0.25} clearcoat={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 0.05, 0.12]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 1.1, 8]} />
        <meshStandardMaterial color="#38bdf8" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  )
}

export function WhiteningTray({ scale = 1 }: { scale?: number }) {
  const ref = useRef<Mesh>(null)
  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = Math.sin(s.clock.elapsedTime) * 0.4
  })
  return (
    <mesh ref={ref} scale={scale} rotation={[0.4, 0.2, 0]}>
      <torusGeometry args={[0.45, 0.14, 16, 48, Math.PI]} />
      <meshPhysicalMaterial
        color="#e0f2fe"
        transmission={0.4}
        roughness={0.15}
        thickness={0.4}
        transparent
        opacity={0.85}
      />
    </mesh>
  )
}

export function ShieldBadge({ scale = 1 }: { scale?: number }) {
  const ref = useRef<Group>(null)
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.35
  })
  return (
    <group ref={ref} scale={scale}>
      <mesh>
        <cylinderGeometry args={[0.55, 0.55, 0.12, 6]} />
        <meshStandardMaterial color="#1d4ed8" emissive="#1e40af" emissiveIntensity={0.6} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

export function RotatingTooth({ scale = 0.7 }: { scale?: number }) {
  const ref = useRef<Group>(null)
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.55
  })
  return (
    <group ref={ref}>
      <ToothModel scale={scale} />
    </group>
  )
}
