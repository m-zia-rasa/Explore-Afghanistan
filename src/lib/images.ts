// Every photograph on the site is routed through this one map. Images are
// Afghanistan photographs stored locally in public/images (sourced from
// Wikimedia Commons, resized for the web). Replace the files under the same
// keys and every page picks them up.
export const IMAGES = {
  hero: '/images/hero.jpg',
  heroFront: '/images/hero-front.jpg',
  camel: '/images/camel.jpg',
  dunes: '/images/dunes.jpg',
  temple: '/images/temple.jpg',
  felucca: '/images/felucca.jpg',
  balloons: '/images/balloons.jpg',
  abuSimbel: '/images/abuSimbel.jpg',
  redSea: '/images/redSea.jpg',
  whiteDesert: '/images/whiteDesert.jpg',
  cairo: '/images/cairo.jpg',
  dahabiya: '/images/dahabiya.jpg',
  philae: '/images/philae.jpg',
} as const

export type PhotoKey = keyof typeof IMAGES

/** Short descriptions used as alt text wherever a photo carries meaning. */
export const IMAGE_ALT: Record<PhotoKey, string> = {
  hero: 'The Bamiyan valley in Afghanistan at sunrise',
  heroFront: '',
  camel: 'The Panjshir valley and river in Afghanistan',
  dunes: 'The Bamiyan valley under the Hindu Kush',
  temple: 'The citadel of Herat, Afghanistan',
  felucca: 'Lake Band-e-Amir in Afghanistan',
  balloons: 'The Bamiyan valley at sunrise',
  abuSimbel: 'The Buddha niches of Bamiyan, Afghanistan',
  redSea: 'Band-e-Amir lake in Afghanistan',
  whiteDesert: 'The Panjshir valley in Afghanistan',
  cairo: 'A street in Kabul, Afghanistan',
  dahabiya: 'The Bamiyan valley in Afghanistan',
  philae: 'The Blue Mosque in Mazar-i-Sharif, Afghanistan',
}