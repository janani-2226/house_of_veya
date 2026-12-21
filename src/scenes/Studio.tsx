import { bookingUrl, INSTAGRAM_HANDLE } from '../config'
import { PHOTOS, type Photo } from './photos'

const SERVICES = ['Bridal and wedding styling', 'Family event styling', 'Personal and wardrobe styling', 'Colour palette analysis', 'Body-shape guidance', 'Shopping together', 'Online styling']

function Whole({ photo, className = '' }: { photo: Photo; className?: string }) {
  return <img src={photo.src} width={photo.w} height={photo.h} alt={photo.alt} loading="lazy" className={`block h-auto w-full ${className}`} />
}

export default function Studio() {
  return (
    <>
      <section data-ground="veshti" aria-label="Colour and shape" className="grid bg-veshti md:grid-cols-2">
        <Whole photo={PHOTOS.seated} />
        <div className="px-5 py-20 md:px-[5vw] md:py-0">
          <h2 className="font-display text-[15vw] leading-[0.95] tracking-[-0.02em] md:sticky md:top-[30svh] md:pb-[12svh] md:text-[7vw]">Wear what loves you back.</h2>
        </div>
      </section>
      <section data-ground="kumkum" aria-label="With Janani" className="grid bg-kumkum text-veshti md:grid-cols-2">
        <Whole photo={PHOTOS.boutique} className="md:order-2" />
        <div className="px-5 py-20 md:px-[5vw] md:py-0">
          <div className="md:sticky md:top-[18svh] md:pb-[8svh]">
            <h2 className="font-display text-[15vw] leading-[0.95] tracking-[-0.02em] md:text-[7vw]">Your day. Janani’s eye.</h2>
            <ul className="mt-10 text-xl leading-[1.7] md:mt-14 md:text-[1.7vw]">{SERVICES.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>
      <section data-ground="veshti" aria-label="Book" className="flex min-h-svh flex-col items-center justify-center gap-9 bg-veshti px-5 py-28 text-center">
        <img src="/logo.webp" width={720} height={720} alt="House of Veya. Bridal, her moment, her styling." loading="lazy" className="h-auto w-56 md:w-72" />
        <h2 className="font-display text-[13vw] leading-[0.95] tracking-[-0.02em] md:text-[7vw]">Your mirror is waiting.</h2>
        <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="bg-kumkum px-8 py-5 text-lg leading-none font-medium text-veshti hover:bg-kumkum/85 md:px-12 md:py-7 md:text-2xl">Book a styling session</a>
        {INSTAGRAM_HANDLE && <a href={`https://instagram.com/${INSTAGRAM_HANDLE}`} className="underline underline-offset-4">Instagram</a>}
        <p>Coimbatore, Karur and online</p>
      </section>
    </>
  )
}
