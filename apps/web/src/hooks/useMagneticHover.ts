import { useRef, useCallback } from 'react'

interface MagneticOptions {
  strength?: number
  radius?: number
}

export function useMagneticHover<T extends HTMLElement>(options: MagneticOptions = {}) {
  const ref = useRef<T>(null)
  const { strength = 0.3, radius = 100 } = options

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const distX = e.clientX - centerX
    const distY = e.clientY - centerY
    const distance = Math.sqrt(distX * distX + distY * distY)

    if (distance < radius) {
      const pull = (1 - distance / radius) * strength
      el.style.transform = `translate(${distX * pull}px, ${distY * pull}px)`
      el.style.transition = 'transform 0.2s cubic-bezier(0.32, 0.72, 0, 1)'
    }
  }, [strength, radius])

  const handleMouseLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'translate(0, 0)'
    el.style.transition = 'transform 0.6s cubic-bezier(0.32, 0.72, 0, 1)'
  }, [])

  return {
    ref,
    magneticProps: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    }
  }
}
