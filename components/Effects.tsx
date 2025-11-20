'use client'

export default function Effects() {
  return (
    <>
      {/* Gradient orbs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary-200/30 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute top-1/2 -right-1/4 w-96 h-96 bg-success-200/30 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-accent-200/30 rounded-full blur-[120px] animate-pulse-slow" />
      </div>
    </>
  )
}
