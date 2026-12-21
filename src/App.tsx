import { useEffect, useState } from 'react'
import { startSmoothScroll, useReducedMotion } from './lib/motion'
import Opening from './scenes/Opening'
import Occasions from './scenes/Occasions'
import Studio from './scenes/Studio'
import Footer from './scenes/Footer'

export default function App() {
  const reduced = useReducedMotion()
  const [atFooter, setAtFooter] = useState(false)

  useEffect(() => (reduced ? undefined : startSmoothScroll()), [reduced])

  // The corner logo steps aside for the large one in the footer.
  useEffect(() => {
    const watcher = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting), { rootMargin: '0px 0px -50% 0px' })
    watcher.observe(document.querySelector('[data-footer]')!)
    return () => watcher.disconnect()
  }, [])

  return (
    <>
      <header className={`fixed top-3 left-3 z-50 transition-[opacity,visibility] duration-300 md:top-7 md:left-8 ${atFooter ? 'invisible opacity-0' : ''}`}>
        <a href="#top" className="block rounded-full"><img src="/logo-small.webp" width={240} height={240} alt="House of Veya" className="h-auto w-[4.75rem] md:w-28" /></a>
      </header>
      <main id="top">
        <Opening />
        <Occasions />
        <Studio />
      </main>
      <Footer />
    </>
  )
}
