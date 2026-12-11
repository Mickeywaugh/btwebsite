import { useEffect } from 'react'

/**
 * Adds `.js` to <html> and reveals `.reveal` elements as they enter the viewport.
 * Elements stay fully visible without JS or under prefers-reduced-motion.
 */
export function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add('js')
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
