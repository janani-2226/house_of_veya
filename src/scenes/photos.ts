// The photographs, shown exactly as supplied. Clear usage rights with each owner before publishing.
export type Photo = { src: string; w: number; h: number; alt: string }
export const PHOTOS = {
  knot: { src: '/photos/knot.webp', w: 1122, h: 1402, alt: 'Red silk and white pearl-edged cloth tied in a knot, hung with gold jhumkas.' },
  veil: { src: '/photos/veil.jpg', w: 736, h: 920, alt: 'A bride in a sheer red veil, her hands covered in pearl and emerald jewellery.' },
  jasmine: { src: '/photos/jasmine.jpg', w: 736, h: 981, alt: 'A green silk lehenga from behind, with a long jasmine braid and red-dyed hands.' },
  redWall: { src: '/photos/red-wall.jpg', w: 736, h: 942, alt: 'A bride in embroidered red, seen from behind against a red wall, on a Vogue India cover.' },
  lotus: { src: '/photos/lotus.jpg', w: 735, h: 802, alt: 'A hand in gold bangles and rings holding a pink lotus.' },
  plate: { src: '/photos/plate.jpg', w: 735, h: 753, alt: 'Hennaed hands holding white blossoms over an engraved metal plate.' },
  seated: { src: '/photos/red-veil-seated.jpg', w: 736, h: 920, alt: 'A woman in embroidered red sits beneath a sheer red dupatta that billows over her.' },
  boutique: { src: '/photos/boutique.jpg', w: 736, h: 981, alt: 'A stylist adjusts an orange lehenga in front of a gilt mirror.' },
  dupatta: { src: '/photos/flying-dupatta.jpg', w: 640, h: 640, alt: 'A red dupatta sweeps past a bride in a red lehenga, her hennaed hands stacked with gold bangles.' },
} satisfies Record<string, Photo>
