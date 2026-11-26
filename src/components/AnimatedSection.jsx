import { useEffect, useRef } from 'react'

export default function AnimatedSection({ children, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const section = ref.current
    if (!window.IntersectionObserver || !section.animate) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      section.animate(
        [{ opacity: 0.45, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 500, easing: 'cubic-bezier(.22, 1, .36, 1)' },
      )
    }, { threshold: 0.08 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return <div className={className} ref={ref}>{children}</div>
}
