import { useRef, useCallback, ReactNode } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  disabled?: boolean
  type?: 'button' | 'submit'
  strength?: number
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  disabled = false,
  type = 'button',
  strength = 0.25,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current
    if (!el || disabled) return

    const rect = el.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const distX = e.clientX - centerX
    const distY = e.clientY - centerY

    el.style.transform = `translate(${distX * strength}px, ${distY * strength}px)`
    el.style.transition = 'transform 0.2s cubic-bezier(0.32, 0.72, 0, 1)'
  }, [strength, disabled])

  const handleMouseLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'translate(0, 0) scale(1)'
    el.style.transition = 'transform 0.6s cubic-bezier(0.32, 0.72, 0, 1)'
  }, [])

  const handlePointerDown = useCallback(() => {
    const el = ref.current
    if (!el || disabled) return
    el.style.transform = 'scale(0.95)'
    el.style.transition = 'transform 0.12s cubic-bezier(0.32, 0.72, 0, 1)'
  }, [disabled])

  const handlePointerUp = useCallback(() => {
    const el = ref.current
    if (!el || disabled) return
    el.style.transform = 'scale(1.03)'
    el.style.transition = 'transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    setTimeout(() => {
      if (!el) return
      el.style.transform = 'translate(0, 0) scale(1)'
      el.style.transition = 'transform 0.5s cubic-bezier(0.32, 0.72, 0, 1)'
    }, 200)
  }, [disabled])

  return (
    <button
      ref={ref}
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {children}
    </button>
  )
}
