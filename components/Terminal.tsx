'use client'

import { useEffect, useState } from 'react'

interface TerminalProps {
  lines: string[]
  delay?: number
  className?: string
}

export default function Terminal({ lines, delay = 50, className = '' }: TerminalProps) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([])
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [currentCharIndex, setCurrentCharIndex] = useState(0)

  useEffect(() => {
    if (currentLineIndex >= lines.length) return

    const currentLine = lines[currentLineIndex]

    if (currentCharIndex < currentLine.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + currentLine[currentCharIndex])
        setCurrentCharIndex(prev => prev + 1)
      }, delay)

      return () => clearTimeout(timeout)
    } else {
      // Line complete, move to next
      const timeout = setTimeout(() => {
        setDisplayedLines(prev => [...prev, currentText])
        setCurrentText('')
        setCurrentCharIndex(0)
        setCurrentLineIndex(prev => prev + 1)
      }, delay * 10)

      return () => clearTimeout(timeout)
    }
  }, [currentLineIndex, currentCharIndex, lines, delay, currentText])

  return (
    <div className={`terminal ${className}`}>
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-2 text-xs text-gray-500">aurora-grid-terminal</span>
      </div>
      <div className="space-y-1 text-sm">
        {displayedLines.map((line, i) => (
          <div key={i} className="text-success-600 font-mono">
            <span className="text-primary-600 mr-2">$</span>
            {line}
          </div>
        ))}
        {currentLineIndex < lines.length && (
          <div className="text-success-600 font-mono">
            <span className="text-primary-600 mr-2">$</span>
            {currentText}
            <span className="typing-cursor" />
          </div>
        )}
      </div>
    </div>
  )
}
