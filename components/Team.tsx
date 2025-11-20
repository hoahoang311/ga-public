'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Team() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const team = [
    {
      name: 'Dr. Sarah Chen',
      role: 'CEO & Co-Founder',
      background: 'Ex-DeepMind, PhD Energy Systems MIT',
      expertise: 'Built AlphaFold energy optimization variants',
      color: 'primary-600'
    },
    {
      name: 'Marcus Rivera',
      role: 'CTO & Co-Founder',
      background: 'Ex-Tesla Autopilot, Stanford CS',
      expertise: 'Led real-time control systems for 10M+ vehicles',
      color: 'success-600'
    },
    {
      name: 'Dr. Priya Malhotra',
      role: 'Chief Science Officer',
      background: 'Ex-NREL, PhD Physics Caltech',
      expertise: '50+ papers on renewable energy physics',
      color: 'accent-600'
    },
    {
      name: 'James O\'Connor',
      role: 'VP Engineering',
      background: 'Ex-Stripe Infrastructure, MIT',
      expertise: 'Built systems processing $1T annually',
      color: 'orange-600'
    }
  ]

  const investors = [
    'Breakthrough Energy Ventures',
    'Lowercarbon Capital',
    'Khosla Ventures',
    'Y Combinator',
    'Bloomberg Beta'
  ]

  const metrics = [
    { icon: '🎓', label: 'Team Background', value: 'MIT, Stanford, Caltech' },
    { icon: '💼', label: 'Prior Experience', value: 'Tesla, DeepMind, NREL' },
    { icon: '📄', label: 'Published Papers', value: '200+ citations' },
    { icon: '🏆', label: 'Industry Awards', value: '12 patents granted' }
  ]

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-4 px-4 py-2 glass rounded-full">
            <span className="text-accent-600 text-sm font-mono uppercase tracking-wider font-semibold">
              THE TEAM
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            Built by{' '}
            <span className="bg-gradient-to-r from-accent-600 to-orange-600 bg-clip-text text-transparent">
              domain experts
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            PhDs and senior engineers who've spent decades in energy systems, real-time control,
            and production ML. Deep technical expertise combined with proven execution.
          </p>
        </motion.div>

        {/* Team grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {team.map((member, index) => (
            <motion.div
              key={index}
              className={`glass p-8 rounded-xl border-l-4 border-${member.color} hover:bg-gray-50 transition-all duration-300 group`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
            >
              <div className="flex items-start gap-4">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br from-${member.color} to-gray-400 flex items-center justify-center text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300`}>
                  {member.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1 text-gray-900">{member.name}</h3>
                  <p className={`text-sm font-mono mb-3 text-${member.color} font-semibold`}>
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm mb-2">
                    {member.background}
                  </p>
                  <p className="text-gray-500 text-xs italic">
                    {member.expertise}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team metrics */}
        <motion.div
          className="grid md:grid-cols-4 gap-6 mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="glass p-6 rounded-lg text-center hover:bg-gray-50 transition-all duration-300"
            >
              <div className="text-4xl mb-3">{metric.icon}</div>
              <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide font-semibold">
                {metric.label}
              </p>
              <p className="text-primary-600 font-mono text-sm font-bold">
                {metric.value}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Investors */}
        <motion.div
          className="glass p-10 rounded-2xl text-center bg-gradient-to-br from-blue-50 to-purple-50"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-gray-900">Backed by Top Climate & Deep-Tech Investors</h3>
          <div className="flex flex-wrap justify-center gap-8">
            {investors.map((investor, index) => (
              <motion.div
                key={index}
                className="text-gray-600 font-mono text-sm hover:text-success-600 transition-colors duration-300 font-semibold"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
              >
                {investor}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to action */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <div className="glass p-12 rounded-2xl border-2 border-primary-200">
            <h3 className="text-4xl font-bold mb-6 text-gray-900">
              Ready to optimize your renewable assets?
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              We're working with select grid-scale operators managing 100MW+ installations.
              If you're serious about autonomous optimization, let's talk.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group relative px-8 py-4 bg-gradient-to-r from-primary-600 to-success-600 text-white font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary-500/30">
                <span className="relative z-10">SCHEDULE DEMO</span>
                <div className="absolute inset-0 bg-white/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
              <button className="px-8 py-4 glass border-2 border-success-500 text-success-700 font-bold rounded-xl transition-all duration-300 hover:bg-success-50 hover:scale-105">
                REQUEST WHITEPAPER
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
