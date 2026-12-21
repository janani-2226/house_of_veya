import { useEffect, useRef } from 'react'
import { gsap, useMedia, useReducedMotion } from '../lib/motion'
import { PHOTOS, type Photo } from './photos'

// from/to: how far across the photograph a narrow screen looks, 0 left to 1 right.
const LIST: { word: string; photo: Photo; from: number; to: number }[] = [
  { word: 'Bridal', photo: PHOTOS.veil, from: 0.3, to: 0.6 },
  { word: 'Bridesmaids', photo: PHOTOS.jasmine, from: 0.35, to: 0.65 },
  { word: 'Wedding', photo: PHOTOS.redWall, from: 0.3, to: 0.6 },
  { word: 'Reception', photo: PHOTOS.lotus, from: 0.25, to: 0.7 },
  { word: 'Family', photo: PHOTOS.plate, from: 0.35, to: 0.65 },
]

// Two photographs fill a wide screen, one fills a phone. Each new one rises over the last like a drawn curtain.
export default function Occasions() {
  const reduced = useReducedMotion()
  const wide = useMedia('(min-width: 768px)')
  const root = useRef<HTMLElement>(null)
  const open = wide ? 2 : 1
  const steps = LIST.length - open

  useEffect(() => {
    if (reduced) return
    const scene = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('[data-panel]')
      const timeline = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } })
      panels.forEach((panel, i) => {
        const at = Math.max(0, i - open + 0.5)
        const img = panel.querySelector('img')!
        const look = (k: number) => () => (panel.offsetWidth - img.offsetWidth) * k
        timeline.fromTo(img, { x: look(LIST[i].from) }, { x: look(LIST[i].to), duration: 1.5 }, at)
        if (i < open) return
        timeline.fromTo(panel, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power1.inOut' }, at)
        timeline.fromTo(panel.querySelector('[data-word]'), { yPercent: 100 }, { yPercent: 0, duration: 0.3, ease: 'power2.out' }, at + 0.3)
      })
      timeline.to({}, { duration: 0.5 }, steps)
    }, root)
    return () => scene.revert()
  }, [reduced, open, steps])

  return (
    <section ref={root} data-ground="kumkum" aria-label="Occasions" style={reduced ? undefined : { height: `${100 + (steps + 0.5) * (wide ? 95 : 110)}vh` }}>
      <ul className={reduced ? 'grid md:grid-cols-2' : 'sticky top-0 h-svh overflow-hidden bg-kumkum'}>
        {LIST.map(({ word, photo, from }, i) => (
          <li key={word} data-panel className={`overflow-hidden ${reduced ? `relative ${i === 4 ? 'md:col-span-2 md:mx-auto md:w-1/2' : ''}` : `absolute inset-y-0 w-full md:w-1/2 ${i % 2 ? 'md:right-0' : 'md:left-0'}`}`}>
            <img src={photo.src} width={photo.w} height={photo.h} alt={photo.alt} loading="lazy" className={reduced ? 'block h-auto w-full' : 'block h-[101%] w-auto max-w-none min-w-full object-cover'} style={reduced ? undefined : { objectPosition: `${from * 100}% 40%` }} />
            <h2 className="absolute bottom-0 left-0 overflow-hidden font-display text-[13vw] leading-none tracking-[-0.02em] md:text-[4.6vw]">
              <span data-word className="block bg-veshti px-5 pt-3 pb-4 md:px-8 md:pt-4 md:pb-5">{word}</span>
            </h2>
          </li>
        ))}
      </ul>
    </section>
  )
}
