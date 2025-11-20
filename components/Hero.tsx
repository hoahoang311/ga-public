'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei'
import { Suspense } from 'react'
import { motion } from 'framer-motion'
import EnergyField from './3d/EnergyField'
import SolarFarm from './3d/SolarFarm'
import EnergyParticles from './3d/EnergyParticles'
import WindTurbine from './3d/WindTurbine'

function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={60} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 4}
      />

      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#0ea5e9" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#22c55e" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        color="#0ea5e9"
      />

      <Suspense fallback={null}>
        <EnergyField />
        <group position={[0, -1, 0]}>
          <SolarFarm />
        </group>
        <group position={[3, 0, -2]} scale={0.8}>
          <WindTurbine />
        </group>
        <group position={[-3, 0, -2]} scale={0.8}>
          <WindTurbine />
        </group>
        <EnergyParticles />
        <Environment preset="sunset" />
      </Suspense>
    </>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <Scene />
        </Canvas>
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-40 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Pre-title */}
          <motion.div
            className="inline-block mb-6 px-4 py-2 glass rounded-full"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="text-primary-600 text-sm font-mono uppercase tracking-wider font-semibold">
              ⚡ Operational Intelligence Platform
            </span>
          </motion.div>

          {/* Main title */}
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            <span className="block text-gray-900">AURORA</span>
            <span className="block bg-gradient-to-r from-primary-600 via-success-500 to-accent-600 bg-clip-text text-transparent">
              GRID
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            Next-generation AI platform that maximizes efficiency of{' '}
            <span className="text-success-600 font-semibold">solar farms</span>,{' '}
            <span className="text-primary-600 font-semibold">wind parks</span>, and{' '}
            <span className="text-accent-600 font-semibold">green hydrogen plants</span>
            {' '}through digital twins and real-time sensor fusion
          </p>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <div className="glass p-6 rounded-xl">
              <div className="text-4xl font-bold text-primary-600 mb-2">23%</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">Efficiency Gain</div>
            </div>
            <div className="glass p-6 rounded-xl">
              <div className="text-4xl font-bold text-success-600 mb-2">$47M</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">Energy Saved</div>
            </div>
            <div className="glass p-6 rounded-xl">
              <div className="text-4xl font-bold text-accent-600 mb-2">18GW</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide font-medium">Under Management</div>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <button className="group relative px-8 py-4 bg-gradient-to-r from-primary-600 to-success-600 text-white font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary-500/30">
              <span className="relative z-10">REQUEST DEMO</span>
              <div className="absolute inset-0 bg-white/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            <button className="px-8 py-4 glass border-2 border-primary-500 text-primary-700 font-bold rounded-xl transition-all duration-300 hover:bg-primary-50 hover:scale-105">
              VIEW ARCHITECTURE
            </button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-primary-400 rounded-full flex items-start justify-center p-2">
              <motion.div
                className="w-1 h-2 bg-primary-600 rounded-full"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
