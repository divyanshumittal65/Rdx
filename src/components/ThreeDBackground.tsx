import { useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Sphere, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

interface FloatingBackgroundProps {
  isDarkMode: boolean
}

const FloatingSphere = ({ isDarkMode }: FloatingBackgroundProps) => {
  const sphereRef = useRef<THREE.Group>(null)

  useEffect(() => {
    const animate = () => {
      if (sphereRef.current) {
        sphereRef.current.rotation.x += 0.0002
        sphereRef.current.rotation.y += 0.0003
      }
    }

    const interval = setInterval(animate, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <group ref={sphereRef}>
      <Sphere args={[2, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color={isDarkMode ? '#3b82f6' : '#2563eb'}
          wireframe
          emissive={isDarkMode ? '#1e40af' : '#1e40af'}
          emissiveIntensity={0.3}
          transparent
          opacity={0.15}
          roughness={1}
          metalness={0}
        />
      </Sphere>
    </group>
  )
}

export const ThreeDBackground = ({ isDarkMode }: FloatingBackgroundProps) => {
  return (
    <div className="three-d-background">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} />
        <FloatingSphere isDarkMode={isDarkMode} />
      </Canvas>
    </div>
  )
}
