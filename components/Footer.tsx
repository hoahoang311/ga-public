'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const links = {
    product: [
      { name: 'Platform Overview', href: '#' },
      { name: 'Digital Twins', href: '#' },
      { name: 'AI Optimization', href: '#' },
      { name: 'Predictive Maintenance', href: '#' },
      { name: 'API Documentation', href: '#' }
    ],
    solutions: [
      { name: 'Solar Farms', href: '#' },
      { name: 'Wind Parks', href: '#' },
      { name: 'Green Hydrogen', href: '#' },
      { name: 'Battery Storage', href: '#' },
      { name: 'Hybrid Systems', href: '#' }
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Research', href: '#' },
      { name: 'Press Kit', href: '#' },
      { name: 'Contact', href: '#' }
    ],
    resources: [
      { name: 'Whitepaper', href: '#' },
      { name: 'Case Studies', href: '#' },
      { name: 'Technical Blog', href: '#' },
      { name: 'Security', href: '#' },
      { name: 'Status', href: '#' }
    ]
  }

  const social = [
    { name: 'LinkedIn', href: '#', icon: '💼' },
    { name: 'Twitter', href: '#', icon: '𝕏' },
    { name: 'GitHub', href: '#', icon: '⚡' },
    { name: 'YouTube', href: '#', icon: '📺' }
  ]

  return (
    <footer className="relative bg-gradient-to-b from-gray-50 to-white border-t border-gray-200">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-3xl font-bold mb-4">
                <span className="text-primary-600">AURORA</span>{' '}
                <span className="text-success-600">GRID</span>
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Autonomous intelligence for the renewable energy revolution.
                Turning every solar panel, wind turbine, and electrolyzer into
                a self-optimizing power system.
              </p>
              <div className="flex gap-4">
                {social.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-primary-50 transition-all duration-300 hover:scale-110 border border-gray-200"
                    aria-label={item.name}
                  >
                    <span className="text-lg">{item.icon}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h4 className="text-primary-600 font-mono text-sm uppercase tracking-wider mb-4 font-semibold">
                {category}
              </h4>
              <ul className="space-y-2">
                {items.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-600 hover:text-success-600 transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          className="glass p-8 rounded-xl mb-12 bg-gradient-to-br from-blue-50 to-green-50 border border-gray-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-2xl font-bold mb-2 text-gray-900">
                Stay on the cutting edge
              </h4>
              <p className="text-gray-600 text-sm">
                Monthly deep dives on renewable energy optimization, AI research, and production deployments.
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="your.email@company.com"
                className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-colors duration-200"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-primary-600 to-success-600 text-white font-bold rounded-lg hover:scale-105 transition-transform duration-200 hover:shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className="pt-8 border-t border-gray-200"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-primary-600 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary-600 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="hover:text-primary-600 transition-colors duration-200">
                Security
              </a>
              <a href="#" className="hover:text-primary-600 transition-colors duration-200">
                Compliance
              </a>
            </div>
            <div className="text-sm text-gray-500 font-mono">
              © {currentYear} Aurora Grid Inc. All rights reserved.
            </div>
          </div>
        </motion.div>

        {/* Easter egg */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
        >
          <p className="text-xs text-gray-400 font-mono">
            Powered by renewable electrons ⚡ Built with Next.js, React Three Fiber & Framer Motion
          </p>
        </motion.div>
      </div>

      {/* Glowing bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-400 to-transparent opacity-50" />
    </footer>
  )
}
