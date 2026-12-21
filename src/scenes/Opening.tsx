import { PHOTOS } from './photos'

// One screen exactly: the knot, the line, nothing to scroll through.
export default function Opening() {
  const { src, w, h, alt } = PHOTOS.knot
  return (
    <section data-ground="veshti" aria-label="Welcome" className="relative h-svh overflow-hidden">
      <div className="absolute -top-[6svh] left-1/2 aspect-[1122/1402] w-[max(100vw,calc(100svh*1122/1402))] md:-top-[6vw] md:w-[max(100vw,calc((100svh+6vw)*1122/1402))] -translate-x-1/2">
        <img src={src} width={w} height={h} alt={alt} fetchPriority="high" className="block h-full w-full" />
        <p aria-hidden className="absolute inset-x-0 top-[calc(6vw+max(6.25rem,7.4vw))] hidden text-center font-display text-[5.6vw] leading-none tracking-[-0.02em] md:block">Be the moment.</p>
      </div>
      <h1 className="absolute inset-x-0 bottom-0 bg-veshti px-5 pt-3 pb-6 font-display text-[15vw] leading-[0.95] tracking-[-0.02em] md:sr-only">Be the moment.</h1>
    </section>
  )
}
