import { bookingUrl, INSTAGRAM_HANDLE, WHATSAPP_NUMBER } from '../config'
import { PHOTOS } from './photos'

const phone = WHATSAPP_NUMBER.replace(/^(\d{2})(\d{5})(\d{5})$/, '+$1 $2 $3')
const link = 'inline-block py-1 underline decoration-1 underline-offset-4 hover:decoration-2'

// The page closes on the lower half of the photograph it opened with: the last jhumka, then open wall.
export default function Footer() {
  const { src, w, h } = PHOTOS.knot
  return (
    <footer data-footer className="bg-kumkum text-veshti">
      <div className="relative md:h-[56vw] md:overflow-hidden">
        <img src={src} width={w} height={h} alt="" loading="lazy" className="block aspect-square w-full object-cover object-bottom md:absolute md:bottom-0 md:aspect-auto md:h-auto" />
        <div className="px-5 pt-12 pb-14 md:absolute md:right-[5vw] md:bottom-[4.5vw] md:p-0 md:text-right md:text-kumkum">
          <h2 className="font-display text-[15vw] leading-[0.95] tracking-[-0.02em] md:text-[5.4vw] md:whitespace-nowrap">Your mirror is waiting.</h2>
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="mt-8 block bg-veshti px-8 py-5 text-center text-lg leading-none font-medium text-kumkum hover:bg-veshti/85 md:mt-[2.4vw] md:inline-block md:bg-kumkum md:px-[3vw] md:py-[1.5vw] md:text-[max(1rem,1.5vw)] md:text-veshti md:hover:bg-kumkum/85">Book a styling session</a>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-veshti/25 px-5 py-12 md:grid-cols-[1fr_auto_auto_auto] md:items-center md:gap-x-[6vw] md:border-0 md:px-[5vw] md:py-14">
        <img src="/logo.webp" width={720} height={720} alt="House of Veya. Bridal, her moment, her styling." loading="lazy" className="col-span-2 h-auto w-44 md:col-span-1 md:w-48" />
        <p className="font-display text-2xl leading-tight">Coimbatore<br />Karur<br />Online</p>
        <p>
          WhatsApp<br />
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={`${link} whitespace-nowrap`}>{phone}</a>
          {INSTAGRAM_HANDLE && <><br /><a href={`https://instagram.com/${INSTAGRAM_HANDLE}`} target="_blank" rel="noopener noreferrer" className={link}>@{INSTAGRAM_HANDLE}</a></>}
        </p>
        <a href="#top" className={`${link} justify-self-start`}>Back to top</a>
      </div>
    </footer>
  )
}
