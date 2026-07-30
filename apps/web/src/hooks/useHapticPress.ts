import { useRef, useCallback } from 'react'

export function useHapticPress<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  const handleTouchStart = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'scale(0.96)'
    el.style.transition = 'transform 0.15s cubic-bezier(0.32, 0.72, 0, 1)'
  }, [])

  const handleTouchEnd = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'scale(1.02)'
    el.style.transition = 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    setTimeout(() => {
      if (!el) return
      el.style.transform = 'scale(1)'
      el.style.transition = 'transform 0.4s cubic-bezier(0.32, 0.72, 0, 1)'
    }, 150)
  }, [])

  return {
    ref,
    hapticProps: {
      onTouchStart: handleTouchStart,
      onTouchEnd: handleTouchEnd,
      onMouseDown: handleTouchStart,
      onMouseUp: handleTouchEnd,
    }
  }
}
