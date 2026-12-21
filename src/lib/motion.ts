import { useSyncExternalStore } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))

export function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(query)
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => matchMedia(query).matches,
  )
}
export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)')

let lenis: Lenis | null = null
export function startSmoothScroll() {
  const l = new Lenis({ lerp: 0.11 })
  lenis = l
  l.on('scroll', ScrollTrigger.update)
  const raf = (t: number) => l.raf(t * 1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(raf)
    l.destroy()
    lenis = null
  }
}
export function scrollToY(y: number, immediate = false) {
  if (lenis) lenis.scrollTo(y, immediate ? { immediate: true } : { duration: 1 })
  else window.scrollTo(0, y)
}
