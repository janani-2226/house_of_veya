// Fill these in before launch.
export const WHATSAPP_NUMBER = '918870436538' // Digits only with country code, e.g. 91 then the number
export const INSTAGRAM_HANDLE = '' // Without the @

const greeting = 'Hello Janani, I would like to book a styling session.'
export const bookingUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting)}`
