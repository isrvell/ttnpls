import { useEffect, useRef } from 'react'

interface ScrollRevealOptions {
  threshold?: number
  rootMargin?: string
  staggerDelay?: number
}

export function useScrollReveal<T extends HTMLElement>(options: ScrollRevealOptions = {}) {
  const ref = useRef<T>(null)
  const { threshold = 0.15, rootMargin = '0px 0px -60px 0px' } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    el.style.opacity = '0'
    el.style.transform = 'translateY(20px)'
    el.style.filter = 'blur(4px)'
    el.style.transition = 'opacity 0.8s cubic-bezier(0.32, 0.72, 0, 1), transform 0.8s cubic-bezier(0.32, 0.72, 0, 1), filter 0.8s cubic-bezier(0.32, 0.72, 0, 1)'

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
          el.style.filter = 'blur(0)'
          observer.unobserve(el)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return ref
}

export function useStaggerReveal<T extends HTMLElement>(options: ScrollRevealOptions = {}) {
  const containerRef = useRef<T>(null)
  const { threshold = 0.1, rootMargin = '0px 0px -40px 0px', staggerDelay = 80 } = options

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const children = Array.from(container.children) as HTMLElement[]

    children.forEach((child) => {
      child.style.opacity = '0'
      child.style.transform = 'translateY(16px)'
      child.style.filter = 'blur(3px)'
    })

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          children.forEach((child, i) => {
            child.style.transition = `opacity 0.7s cubic-bezier(0.32, 0.72, 0, 1) ${i * staggerDelay}ms, transform 0.7s cubic-bezier(0.32, 0.72, 0, 1) ${i * staggerDelay}ms, filter 0.7s cubic-bezier(0.32, 0.72, 0, 1) ${i * staggerDelay}ms`
            child.style.opacity = '1'
            child.style.transform = 'translateY(0)'
            child.style.filter = 'blur(0)'
          })
          observer.unobserve(container)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [threshold, rootMargin, staggerDelay])

  return containerRef
}
