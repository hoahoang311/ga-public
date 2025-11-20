import type { Metadata } from 'next'
import { Space_Grotesk, Space_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
})

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'AURORA GRID — AI-Powered Renewable Energy Intelligence',
  description: 'Next-generation operational intelligence platform using AI, digital twins, and real-time sensor fusion to maximize efficiency of solar farms, wind parks, and green hydrogen plants.',
  keywords: 'renewable energy, AI, digital twins, solar optimization, wind energy, green hydrogen, energy intelligence',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${spaceMono.variable} font-sans bg-white text-gray-900 antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  )
}
