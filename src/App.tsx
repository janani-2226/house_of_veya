import { useEffect, useState } from 'react'
import { bookingUrl } from './config'
import { ScrollTrigger, startSmoothScroll, useReducedMotion } from './lib/motion'
import Opening from './scenes/Opening'
import Occasions from './scenes/Occasions'
import Studio from './scenes/Studio'

export default function App() {
  const reduced = useReducedMotion()
  const [onRed, setOnRed] = useState(false)

  useEffect(() => (reduced ? undefined : startSmoothScroll()), [reduced])

  // The header swaps silks to stand out from whichever scene is beneath it.
  useEffect(() => {
    const triggers = [...document.querySelectorAll<HTMLElement>('main [data-ground]')].map((el) =>
      ScrollTrigger.create({ trigger: el, start: 'top 60px', end: 'bottom 60px', onToggle: (t) => { if (t.isActive) setOnRed(el.dataset.ground === 'kumkum') } }))
    return () => triggers.forEach((t) => t.kill())
  }, [reduced])

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 flex items-start justify-between px-3 pt-3 md:px-8 md:pt-7`}>
        <a href="#top" className="block rounded-full"><img src="/logo-small.webp" width={240} height={240} alt="House of Veya" className="h-auto w-[4.75rem] md:w-28" /></a>
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-4 py-3 text-[0.9375rem] leading-none font-medium transition-colors duration-300 md:px-6 md:py-4 md:text-base ${onRed ? 'bg-veshti text-kumkum hover:bg-veshti/85' : 'bg-kumkum text-veshti hover:bg-kumkum/85'}`}
        >
          Book a styling session
        </a>
      </header>
      <main id="top">
        <Opening />
        <Occasions />
        <Studio />
      </main>
    </>
  )
}
