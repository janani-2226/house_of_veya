import { PHOTOS, type Photo } from './photos'

const SERVICES = ['Bridal and wedding styling', 'Family event styling', 'Personal and wardrobe styling', 'Colour palette analysis', 'Body-shape guidance', 'Shopping together', 'Online styling']

function Whole({ photo, className = '' }: { photo: Photo; className?: string }) {
  return <img src={photo.src} width={photo.w} height={photo.h} alt={photo.alt} loading="lazy" className={`block h-auto w-full ${className}`} />
}

export default function Studio() {
  return (
    <>
      <section aria-label="Colour and shape" className="grid bg-veshti md:grid-cols-2">
        <Whole photo={PHOTOS.seated} />
        <div className="px-5 py-20 md:px-[5vw] md:py-0">
          <h2 className="font-display text-[15vw] leading-[0.95] tracking-[-0.02em] md:sticky md:top-[30svh] md:pb-[12svh] md:text-[7vw]">Wear what loves you back.</h2>
        </div>
      </section>
      <section aria-label="With Janani" className="grid bg-kumkum text-veshti md:grid-cols-2">
        <Whole photo={PHOTOS.boutique} className="md:order-2" />
        <div className="px-5 py-20 md:px-[5vw] md:py-0">
          <div className="md:sticky md:top-[18svh] md:pb-[8svh]">
            <h2 className="font-display text-[15vw] leading-[0.95] tracking-[-0.02em] md:text-[7vw]">Your day. Janani’s eye.</h2>
            <ul className="mt-10 text-xl leading-[1.7] md:mt-14 md:text-[1.7vw]">{SERVICES.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </section>
    </>
  )
}
