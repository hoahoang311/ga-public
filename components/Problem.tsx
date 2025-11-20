'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Terminal from './Terminal'

export default function Problem() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const problems = [
    {
      title: 'Blind Operations',
      description: 'Grid operators flying blind with 15-30 minute data latency. By the time you see a problem, you\'ve already lost $200K in wasted energy.',
      icon: '⚠️',
      color: 'primary-600'
    },
    {
      title: 'Manual Optimization',
      description: 'Engineers manually adjusting turbine pitch and panel orientation. What worked yesterday fails today because weather patterns evolved.',
      icon: '🔧',
      color: 'success-600'
    },
    {
      title: 'Reactive Maintenance',
      description: 'Fixing failures after they happen. A single unplanned turbine shutdown costs $50K/day while technicians scramble.',
      icon: '💥',
      color: 'accent-600'
    },
    {
      title: 'Fragmented Systems',
      description: 'SCADA, weather APIs, maintenance logs, and grid data living in separate silos. Zero correlation. Zero intelligence.',
      icon: '🔌',
      color: 'orange-600'
    }
  ]

  const terminalLines = [
    'Initializing system diagnostics...',
    'Scanning renewable energy infrastructure...',
    'WARNING: 47% of solar capacity underperforming',
    'WARNING: Wind farm efficiency 31% below forecast',
    'ERROR: Predictive maintenance offline',
    'ERROR: Real-time optimization disabled',
    'CRITICAL: $2.3M annual energy waste detected',
    'Recommendation: Deploy Aurora Grid intelligence layer'
  ]

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full grid-bg" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-4 px-4 py-2 glass rounded-full">
            <span className="text-red-600 text-sm font-mono uppercase tracking-wider font-semibold">
              THE CHALLENGE
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            Renewable energy is{' '}
            <span className="text-red-600">bleeding value</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Grid-scale renewable infrastructure operates in the dark ages—legacy SCADA systems,
            manual interventions, and reactive maintenance. The result? Billions in wasted clean energy.
          </p>
        </motion.div>

        {/* Terminal diagnostic */}
        <motion.div
          className="max-w-4xl mx-auto mb-20"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Terminal lines={terminalLines} delay={30} />
        </motion.div>

        {/* Problem grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              className={`glass p-8 rounded-xl border-l-4 border-${problem.color} hover:bg-gray-50 transition-all duration-300 group`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {problem.icon}
              </div>
              <h3 className={`text-2xl font-bold mb-3 text-${problem.color}`}>
                {problem.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* The cost */}
        <motion.div
          className="glass p-12 rounded-2xl text-center border-2 border-red-200"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <div className="text-7xl font-bold mb-4">
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              $127B
            </span>
          </div>
          <p className="text-2xl text-gray-700 mb-2 font-semibold">
            Lost annually in renewable energy inefficiency
          </p>
          <p className="text-gray-500 font-mono text-sm">
            Source: International Renewable Energy Agency (IRENA) 2024
          </p>
        </motion.div>

        {/* Transition to solution */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.6 }}
        >
          <div className="h-px bg-gradient-to-r from-transparent via-primary-300 to-transparent mb-8" />
          <p className="text-xl text-primary-600 font-mono font-semibold">
            What if every asset had a digital brain?
          </p>
        </motion.div>
      </div>
    </section>
  )
}
