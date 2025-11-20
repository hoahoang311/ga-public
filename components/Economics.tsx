'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

function CountUp({ end, duration = 2, prefix = '', suffix = '' }: { end: number; duration?: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime: number | null = null
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)

      setCount(Math.floor(progress * end))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [end, duration, isInView])

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

export default function Economics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const metrics = [
    {
      value: '23',
      suffix: '%',
      label: 'Energy Yield Increase',
      description: 'vs. manual operation',
      color: 'primary-600'
    },
    {
      value: '87',
      suffix: '%',
      label: 'Unplanned Downtime Reduction',
      description: 'through predictive maintenance',
      color: 'success-600'
    },
    {
      value: '6',
      suffix: 'mo',
      label: 'ROI Payback Period',
      description: 'for 100MW+ installations',
      color: 'accent-600'
    },
    {
      value: '47',
      prefix: '$',
      suffix: 'M',
      label: 'Value Captured Annually',
      description: 'for 1GW solar portfolio',
      color: 'orange-600'
    }
  ]

  const useCases = [
    {
      title: '500MW Solar Farm - California',
      problem: 'Soiling losses and suboptimal inverter dispatch costing $8M/year',
      solution: 'Real-time soiling detection + ML-based inverter optimization',
      results: [
        '+18% energy yield',
        '$14.4M additional annual revenue',
        'ROI in 4.2 months'
      ]
    },
    {
      title: '1.2GW Wind Park - Texas',
      problem: 'Reactive maintenance causing 11% unplanned downtime',
      solution: 'Vibration analysis + digital twin predictive maintenance',
      results: [
        '-89% unplanned failures',
        '+$31M annual value',
        '2-week failure prediction window'
      ]
    },
    {
      title: '200MW Green Hydrogen - Australia',
      problem: 'Electrolyzer stack degradation 40% faster than spec',
      solution: 'Physics-based digital twin + autonomous operating parameter tuning',
      results: [
        '+67% stack lifespan',
        '$22M capex deferral',
        '99.2% uptime achieved'
      ]
    }
  ]

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 grid-bg" />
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
            <span className="text-success-600 text-sm font-mono uppercase tracking-wider font-semibold">
              THE ECONOMICS
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            Measurably{' '}
            <span className="bg-gradient-to-r from-success-600 to-primary-600 bg-clip-text text-transparent">
              profitable
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We deliver measurable ROI through autonomous optimization that generates
            value 24/7. Every optimization is tracked, measured, and validated.
          </p>
        </motion.div>

        {/* Key metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              className={`glass p-8 rounded-xl text-center border-t-4 border-${metric.color} hover:scale-105 transition-all duration-300 hover:shadow-lg`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
            >
              <div className={`text-6xl font-bold mb-3 text-${metric.color}`}>
                <CountUp
                  end={parseInt(metric.value)}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900">
                {metric.label}
              </h3>
              <p className="text-sm text-gray-500 font-mono">
                {metric.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Case studies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Production Deployments
          </h3>
          <div className="space-y-8">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                className="glass p-8 rounded-xl hover:bg-gray-50 transition-all duration-300"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 1 + index * 0.2 }}
              >
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Title and problem */}
                  <div>
                    <h4 className="text-xl font-bold mb-4 text-primary-600">
                      {useCase.title}
                    </h4>
                    <p className="text-red-600 font-mono text-sm mb-2 font-semibold">
                      Problem:
                    </p>
                    <p className="text-gray-600 text-sm">
                      {useCase.problem}
                    </p>
                  </div>

                  {/* Solution */}
                  <div>
                    <p className="text-success-600 font-mono text-sm mb-2 font-semibold">
                      Solution:
                    </p>
                    <p className="text-gray-600 text-sm">
                      {useCase.solution}
                    </p>
                  </div>

                  {/* Results */}
                  <div>
                    <p className="text-accent-600 font-mono text-sm mb-3 font-semibold">
                      Results:
                    </p>
                    <ul className="space-y-2">
                      {useCase.results.map((result, i) => (
                        <li key={i} className="text-gray-900 font-semibold flex items-center gap-2">
                          <span className="text-success-600">▸</span>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pricing model */}
        <motion.div
          className="mt-20 glass p-10 rounded-2xl border-2 border-primary-200"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">
            Performance-Based Pricing
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="text-6xl mb-4">💰</div>
              <h4 className="text-xl font-bold mb-3 text-success-600">
                Aligned incentives
              </h4>
              <p className="text-gray-600">
                You pay as a % of incremental value generated. If we don't increase your
                energy revenue or reduce your O&M costs, you don't pay.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">📊</div>
              <h4 className="text-xl font-bold mb-3 text-primary-600">
                Real-time value tracking
              </h4>
              <p className="text-gray-600">
                Live dashboard shows exact $ value generated vs. baseline. Complete transparency
                into every kWh optimized and every failure prevented.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
