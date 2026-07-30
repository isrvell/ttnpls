import { useEffect, useRef, useState } from 'react'

interface AnimatedProgressProps {
  value: number
  className?: string
  showGlow?: boolean
}

export function AnimatedProgress({ value, className = '', showGlow = true }: AnimatedProgressProps) {
  const [width, setWidth] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setWidth(value), 100)
      return () => clearTimeout(timer)
    }
  }, [isVisible, value])

  return (
    <div ref={ref} className={`progress-bg ${className}`}>
      <div
        className="h-full rounded-full relative overflow-hidden"
        style={{
          width: `${width}%`,
          background: 'linear-gradient(90deg, var(--color-accent-gold), var(--color-brand-400))',
          transition: 'width 1.2s cubic-bezier(0.32, 0.72, 0, 1)',
          boxShadow: showGlow && width > 0 ? '0 0 12px var(--color-glow-primary)' : 'none',
        }}
      >
        {/* Shimmer overlay on fill */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
            animation: width > 0 ? 'shimmer 2s cubic-bezier(0.4, 0, 0.6, 1) 1.2s 1' : 'none',
            backgroundSize: '200% 100%',
          }}
        />
      </div>
    </div>
  )
}
