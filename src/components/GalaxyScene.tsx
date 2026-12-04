import { useRef, useMemo, useState, useEffect, Component, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars, Float } from '@react-three/drei'
import * as THREE from 'three'
import type { Points, Mesh, Group } from 'three'

/* ── Error Boundary for 3D Canvas Fallback ── */
interface ErrorBoundaryProps {
  children: ReactNode
  fallback: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    console.warn('WebGL Rendering Error, switching to fallback:', error)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

/* ── Nebula particles ── */
function NebulaParticles({
  count = 750,
  reducedMotion = false,
}: {
  count?: number
  reducedMotion?: boolean
}) {
  const ref = useRef<Points>(null)
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#398BFF'), // Electric blue
      new THREE.Color('#8655FF'), // Violet
      new THREE.Color('#582496'), // Deep purple
      new THREE.Color('#00E5FF'), // Cyan spark
      new THREE.Color('#C084FC'), // Soft lilac
    ]
    for (let i = 0; i < count; i++) {
      const r = 3.5 + Math.random() * 20
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 1.15 - 3
      pos[i * 3 + 2] = r * Math.cos(phi)

      const c = palette[Math.floor(Math.random() * palette.length)]
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return { positions: pos, colors: col }
  }, [count])

  useFrame((_state, delta) => {
    if (ref.current && !reducedMotion) {
      ref.current.rotation.y += delta * 0.016
      ref.current.rotation.x += delta * 0.004
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ── Deep Nebula Mist Depth Layer ── */
function NebulaMist({
  count = 90,
  reducedMotion = false,
}: {
  count?: number
  reducedMotion?: boolean
}) {
  const ref = useRef<Points>(null)
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#271252'),
      new THREE.Color('#1d4ed8'),
      new THREE.Color('#6d28d9'),
    ]
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 32
      pos[i * 3 + 1] = (Math.random() - 0.5) * 26 - 3
      pos[i * 3 + 2] = -4 - Math.random() * 18

      const c = palette[Math.floor(Math.random() * palette.length)]
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return { positions: pos, colors: col }
  }, [count])

  useFrame((_state, delta) => {
    if (ref.current && !reducedMotion) {
      ref.current.rotation.y -= delta * 0.008
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.65}
        vertexColors
        transparent
        opacity={0.14}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ── Concentric Saturn-like Rings ── */
function OrbitalRings() {
  const groupRef = useRef<Group>(null)

  useFrame((_state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.z += delta * 0.06
    }
  })

  return (
    <group ref={groupRef} rotation={[Math.PI / 3.2, 0.25, 0]}>
      {/* Primary inner electric-blue ring */}
      <mesh>
        <ringGeometry args={[3.2, 3.8, 96]} />
        <meshBasicMaterial
          color="#398BFF"
          side={THREE.DoubleSide}
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Secondary outer violet ring */}
      <mesh>
        <ringGeometry args={[4.1, 4.4, 96]} />
        <meshBasicMaterial
          color="#8655FF"
          side={THREE.DoubleSide}
          transparent
          opacity={0.2}
        />
      </mesh>

      {/* Thin faint outer boundary */}
      <mesh>
        <ringGeometry args={[4.6, 4.65, 96]} />
        <meshBasicMaterial
          color="#F5F3FF"
          side={THREE.DoubleSide}
          transparent
          opacity={0.15}
        />
      </mesh>
    </group>
  )
}

/* ── Orbiting Moon / Satellite ── */
function OrbitingMoon() {
  const moonRef = useRef<Mesh>(null)
  const angleRef = useRef(0)

  useFrame((_state, delta) => {
    angleRef.current += delta * 0.6
    if (moonRef.current) {
      const radiusX = 4.8
      const radiusZ = 3.6
      moonRef.current.position.x = Math.cos(angleRef.current) * radiusX
      moonRef.current.position.z = Math.sin(angleRef.current) * radiusZ
      moonRef.current.position.y = Math.sin(angleRef.current * 1.5) * 1.2
    }
  })

  return (
    <mesh ref={moonRef}>
      <sphereGeometry args={[0.22, 24, 24]} />
      <meshStandardMaterial
        color="#398BFF"
        emissive="#398BFF"
        emissiveIntensity={0.8}
        roughness={0.2}
      />
      <pointLight color="#398BFF" intensity={0.5} distance={3} />
    </mesh>
  )
}

/* ── Main Celestial Planet ── */
function Planet({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const planetRef = useRef<Mesh>(null)

  useFrame((_state, delta) => {
    if (planetRef.current && !reducedMotion) {
      planetRef.current.rotation.y += delta * 0.07
      planetRef.current.rotation.x += delta * 0.02
    }
  })

  return (
    <Float
      speed={reducedMotion ? 0 : 1.5}
      rotationIntensity={reducedMotion ? 0 : 0.2}
      floatIntensity={reducedMotion ? 0 : 0.45}
    >
      <group scale={0.52} position={[3.2, 1.35, -3.2]}>
        {/* Core Planet */}
        <mesh ref={planetRef}>
          <sphereGeometry args={[2.2, 32, 32]} />
          <meshStandardMaterial
            color="#160D2B"
            emissive="#8655FF"
            emissiveIntensity={0.26}
            roughness={0.45}
            metalness={0.45}
          />
        </mesh>

        {/* Atmospheric Glow Shell */}
        <mesh>
          <sphereGeometry args={[2.35, 24, 24]} />
          <meshBasicMaterial
            color="#398BFF"
            transparent
            opacity={0.12}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Outer subtle violet corona */}
        <mesh>
          <sphereGeometry args={[2.48, 20, 20]} />
          <meshBasicMaterial
            color="#8655FF"
            transparent
            opacity={0.06}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
          />
        </mesh>

        <OrbitalRings />
        <OrbitingMoon />
      </group>
    </Float>
  )
}

/* ── Interactive Parallax & Scroll Camera Rig ── */
function CameraRig({ isMobile }: { isMobile: boolean }) {
  const { camera } = useThree()
  const target = useRef({ x: 0, y: 0 })
  const scrollProgressRef = useRef(0)

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      )
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll, { passive: true })

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      target.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    if (isFinePointer) {
      window.addEventListener('pointermove', onMove, { passive: true })
    }

    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
      if (isFinePointer) {
        window.removeEventListener('pointermove', onMove)
      }
    }
  }, [])

  useFrame(() => {
    const scrollProgress = scrollProgressRef.current
    const scrollYOffset = -scrollProgress * 6.5
    const scrollZOffset = -scrollProgress * 2.4

    const baseZ = (isMobile ? 10.5 : 8.2) + scrollZOffset
    const baseY = (isMobile ? 1.4 : 0.8) + scrollYOffset
    const damping = 0.035

    camera.position.x += (target.current.x * 0.65 - camera.position.x) * damping
    camera.position.y += (-target.current.y * 0.45 + baseY - camera.position.y) * damping
    camera.position.z += (baseZ - camera.position.z) * damping
    camera.lookAt(0, scrollYOffset * 0.85, 0)
  })

  return null
}

/* ── Pure CSS Galaxy Fallback for unsupported devices ── */
function GalaxyFallback() {
  return (
    <div className="galaxy-fallback" aria-hidden="true">
      <div className="galaxy-fallback__nebula" />
      <div className="galaxy-fallback__planet" />
      <div className="galaxy-fallback__ring" />
      <div className="galaxy-fallback__stars" />
    </div>
  )
}

/* ── Main Exported 3D Galaxy Canvas Component ── */
export default function GalaxyScene() {
  const [isMobile, setIsMobile] = useState(false)
  const [hasWebGL, setHasWebGL] = useState(true)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [isTabHidden, setIsTabHidden] = useState(false)

  useEffect(() => {
    // Check mobile screen width
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile, { passive: true })

    // Pause WebGL loop when tab is hidden
    const onVisibility = () => setIsTabHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)

    // Check reduced motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(motionQuery.matches)
    const handleMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    motionQuery.addEventListener('change', handleMotionChange)

    // Check WebGL availability
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      if (!gl) setHasWebGL(false)
    } catch {
      setHasWebGL(false)
    }

    return () => {
      window.removeEventListener('resize', checkMobile)
      document.removeEventListener('visibilitychange', onVisibility)
      motionQuery.removeEventListener('change', handleMotionChange)
    }
  }, [])

  if (!hasWebGL) {
    return <GalaxyFallback />
  }

  return (
    <WebGLErrorBoundary fallback={<GalaxyFallback />}>
      <Canvas
        frameloop={isTabHidden ? 'never' : 'always'}
        camera={{ position: [0, 1, 8.5], fov: isMobile ? 55 : 48 }}
        dpr={1}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <color attach="background" args={['#070610']} />
        <fog attach="fog" args={['#070610', 8, 30]} />

        {/* Cinematic Atmospheric Lighting */}
        <ambientLight intensity={0.22} />
        <pointLight position={[6, 5, 5]} intensity={1.4} color="#398BFF" />
        <pointLight position={[-6, -4, 3]} intensity={0.8} color="#8655FF" />

        {/* Deep Starfield */}
        <Stars
          radius={55}
          depth={65}
          count={isMobile ? 500 : 900}
          factor={4}
          saturation={0.3}
          fade
          speed={prefersReducedMotion ? 0 : 0.35}
        />

        {/* Dynamic Camera Parallax */}
        {!prefersReducedMotion && <CameraRig isMobile={isMobile} />}

        {/* Nebula Dust Clusters */}
        <NebulaParticles
          count={prefersReducedMotion ? 160 : isMobile ? 200 : 360}
          reducedMotion={prefersReducedMotion}
        />

        {/* Deep Nebula Mist */}
        <NebulaMist
          count={prefersReducedMotion ? 24 : isMobile ? 30 : 45}
          reducedMotion={prefersReducedMotion}
        />

        {/* Core Animated Celestial Body */}
        <Planet reducedMotion={prefersReducedMotion} />
      </Canvas>
    </WebGLErrorBoundary>
  )
}
