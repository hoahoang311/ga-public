'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere } from '@react-three/drei'
import * as THREE from 'three'

export default function DigitalGlobe() {
  const globeRef = useRef<THREE.Mesh>(null)
  const ringsRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
      ringsRef.current.rotation.z = state.clock.elapsedTime * 0.05
    }
  })

  return (
    <group>
      {/* Main globe */}
      <Sphere ref={globeRef} args={[1, 64, 64]}>
        <meshStandardMaterial
          color="#0c4a6e"
          wireframe
          emissive="#0ea5e9"
          emissiveIntensity={0.2}
          transparent
          opacity={0.5}
        />
      </Sphere>

      {/* Energy rings */}
      <group ref={ringsRef}>
        {[1.2, 1.4, 1.6].map((radius, i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[radius, 0.01, 16, 100]} />
            <meshStandardMaterial
              color="#22c55e"
              emissive="#22c55e"
              emissiveIntensity={0.8}
              transparent
              opacity={0.5 - i * 0.1}
            />
          </mesh>
        ))}
      </group>

      {/* Glow effect */}
      <Sphere args={[1.1, 64, 64]}>
        <meshBasicMaterial
          color="#0ea5e9"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  )
}
