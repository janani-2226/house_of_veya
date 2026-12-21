import { PHOTOS } from './photos'

// One screen exactly: the knot, the line, nothing to scroll through.
export default function Opening() {
  const { src, w, h, alt } = PHOTOS.knot
  return (
    <section aria-label="Welcome" className="relative h-svh overflow-hidden">
      <div className="absolute -top-[9svh] left-1/2 aspect-[1122/1402] w-[max(100vw,calc(100svh*1122/1402))] md:-top-[8.5vw] md:w-[max(100vw,calc((100svh+8.5vw)*1122/1402))] -translate-x-1/2">
        <img src={src} width={w} height={h} alt={alt} fetchPriority="high" className="block h-full w-full" />
        <p aria-hidden className="absolute inset-x-0 top-[13.5vw] hidden text-center font-display text-[5.6vw] leading-none tracking-[-0.02em] md:block">Be the moment.</p>
      </div>
      <h1 className="absolute inset-x-0 bottom-0 bg-veshti px-5 pt-3 pb-6 font-display text-[15vw] leading-[0.95] tracking-[-0.02em] md:sr-only">Be the moment.</h1>
    </section>
  )
}
