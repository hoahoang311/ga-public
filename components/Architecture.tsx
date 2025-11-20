'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { Suspense, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import DigitalGlobe from './3d/DigitalGlobe'

function ArchScene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={50} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1}
      />
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#0ea5e9" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#22c55e" />
      <Suspense fallback={null}>
        <DigitalGlobe />
      </Suspense>
    </>
  )
}

export default function Architecture() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedLayer, setSelectedLayer] = useState(0)

  const architectureLayers = [
    {
      name: 'Edge Intelligence',
      description: 'Real-time sensor fusion at the asset level. Process 10,000+ data points/second from turbines, inverters, weather stations, and grid sensors.',
      tech: ['Rust-based edge compute', 'Sub-10ms latency', 'Offline-first architecture'],
      color: 'primary-600'
    },
    {
      name: 'Digital Twin Core',
      description: 'Physics-based simulation running parallel to physical assets. Predict performance degradation 14 days before failure with 94% accuracy.',
      tech: ['GPU-accelerated physics', 'CFD wind modeling', 'PV thermal dynamics'],
      color: 'success-600'
    },
    {
      name: 'AI Optimization Engine',
      description: 'Reinforcement learning models that control asset parameters in real-time. Each decision optimizes for energy yield, equipment life, and grid demand.',
      tech: ['Multi-objective RL', 'Federated learning', 'Explainable AI'],
      color: 'accent-600'
    },
    {
      name: 'Orchestration Layer',
      description: 'Coordinates across entire fleet. Balance energy production, storage dispatch, and grid commitments while maximizing revenue.',
      tech: ['Event-driven architecture', 'Real-time bidding', 'Portfolio optimization'],
      color: 'orange-600'
    }
  ]

  const capabilities = [
    { icon: '🔮', title: 'Predictive Maintenance', value: '14-day foresight' },
    { icon: '⚡', title: 'Real-time Optimization', value: '<100ms response' },
    { icon: '🧠', title: 'Autonomous Control', value: '24/7 operation' },
    { icon: '📡', title: 'Sensor Fusion', value: '10K+ points/sec' },
    { icon: '🌐', title: 'Fleet Coordination', value: 'Multi-GW scale' },
    { icon: '📊', title: 'Performance Analytics', value: 'Live dashboards' }
  ]

  return (
    <section ref={ref} className="relative py-32 px-6 bg-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-4 px-4 py-2 glass rounded-full">
            <span className="text-success-600 text-sm font-mono uppercase tracking-wider font-semibold">
              THE SOLUTION
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            The{' '}
            <span className="bg-gradient-to-r from-primary-600 to-success-600 bg-clip-text text-transparent">
              Digital Twin
            </span>{' '}
            Architecture
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A unified intelligence layer that sees, thinks, and acts—turning every renewable asset
            into an autonomous, self-optimizing power system.
          </p>
        </motion.div>

        {/* Main visual + layers */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* 3D Globe */}
          <motion.div
            className="glass rounded-2xl p-8 h-[500px] bg-gradient-to-br from-blue-50 to-green-50"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Canvas>
              <ArchScene />
            </Canvas>
            <div className="text-center mt-4">
              <p className="text-primary-600 font-mono text-sm font-semibold">
                Live digital twin network — 18GW under active management
              </p>
            </div>
          </motion.div>

          {/* Layer selector */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {architectureLayers.map((layer, index) => (
              <div
                key={index}
                className={`glass p-6 rounded-xl cursor-pointer transition-all duration-300 border-l-4 ${
                  selectedLayer === index
                    ? `bg-gray-50 scale-105 border-${layer.color}`
                    : 'hover:bg-gray-50 border-transparent'
                }`}
                onClick={() => setSelectedLayer(index)}
              >
                <h3 className={`text-2xl font-bold mb-3 text-${layer.color}`}>
                  {layer.name}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {layer.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {layer.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-mono text-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Capabilities grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-center mb-10 text-gray-900">
            Core Capabilities
          </h3>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
            {capabilities.map((cap, index) => (
              <motion.div
                key={index}
                className="glass p-6 rounded-xl text-center hover:bg-gray-50 transition-all duration-300 group"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {cap.icon}
                </div>
                <h4 className="text-sm font-bold mb-2 text-gray-700">
                  {cap.title}
                </h4>
                <p className="text-primary-600 text-xs font-mono font-semibold">
                  {cap.value}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tech stack */}
        <motion.div
          className="mt-20 glass p-10 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center text-gray-900">Built on Production-Grade Infrastructure</h3>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-primary-600 font-mono text-sm mb-2 font-semibold">Edge Compute</div>
              <div className="text-gray-600 text-xs">Rust + WASM</div>
            </div>
            <div>
              <div className="text-success-600 font-mono text-sm mb-2 font-semibold">ML Platform</div>
              <div className="text-gray-600 text-xs">PyTorch + Ray</div>
            </div>
            <div>
              <div className="text-accent-600 font-mono text-sm mb-2 font-semibold">Time-Series DB</div>
              <div className="text-gray-600 text-xs">TimescaleDB</div>
            </div>
            <div>
              <div className="text-orange-600 font-mono text-sm mb-2 font-semibold">Orchestration</div>
              <div className="text-gray-600 text-xs">Kubernetes + Kafka</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
