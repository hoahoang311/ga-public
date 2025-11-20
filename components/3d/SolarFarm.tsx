'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

interface SolarPanelProps {
  position: [number, number, number]
  index: number
}

function SolarPanel({ position, index }: SolarPanelProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime
      meshRef.current.rotation.x = Math.sin(time * 0.5 + index) * 0.1
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[0.8, 0.05, 0.5]} />
        <meshStandardMaterial
          color="#0c4a6e"
          metalness={0.7}
          roughness={0.2}
          emissive="#0ea5e9"
          emissiveIntensity={0.1}
        />
      </mesh>
    </Float>
  )
}

export default function SolarFarm() {
  const panels = useMemo(() => {
    const temp = []
    for (let i = 0; i < 15; i++) {
      const x = (i % 5) * 1.2 - 2.4
      const z = Math.floor(i / 5) * 1.2 - 1.2
      temp.push({ position: [x, 0, z] as [number, number, number], index: i })
    }
    return temp
  }, [])

  return (
    <group>
      {panels.map((panel, i) => (
        <SolarPanel key={i} position={panel.position} index={panel.index} />
      ))}
    </group>
  )
}
