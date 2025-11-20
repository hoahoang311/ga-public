'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Cylinder } from '@react-three/drei'
import * as THREE from 'three'

export default function WindTurbine() {
  const bladesRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (bladesRef.current) {
      bladesRef.current.rotation.z += 0.02
    }
  })

  return (
    <group>
      {/* Tower */}
      <Cylinder args={[0.05, 0.08, 2, 8]} position={[0, -0.5, 0]}>
        <meshStandardMaterial
          color="#64748b"
          metalness={0.6}
          roughness={0.3}
          emissive="#0ea5e9"
          emissiveIntensity={0.05}
        />
      </Cylinder>

      {/* Nacelle */}
      <mesh position={[0, 0.6, 0]}>
        <boxGeometry args={[0.3, 0.15, 0.15]} />
        <meshStandardMaterial
          color="#1a1a2e"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Blades */}
      <group ref={bladesRef} position={[0, 0.6, 0.08]}>
        {[0, 120, 240].map((angle, i) => (
          <mesh
            key={i}
            rotation={[0, 0, (angle * Math.PI) / 180]}
            position={[0, 0, 0]}
          >
            <boxGeometry args={[0.03, 0.8, 0.01]} />
            <meshStandardMaterial
              color="#f1f5f9"
              metalness={0.5}
              roughness={0.4}
              emissive="#22c55e"
              emissiveIntensity={0.1}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}
