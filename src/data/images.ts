import { asset } from '@/lib/asset'

/**
 * Every photo on the site, in one place. Replace a file in public/images to change it everywhere.
 * All photos: Unsplash License (free for commercial use). Credits: README.md → "Photography".
 */
export interface SiteImage {
  src: string
  srcSet?: string
  width: number
  height: number
  alt: string
}

const HERO_ALT = 'An open ruled book on a wooden desk, with a green pen on the page and two pencils beside it'

export const images = {
  /** The wide, low strip under the headline. */
  hero: {
    src: asset('/images/hero-1600.webp'),
    srcSet: `${asset('/images/hero-900.webp')} 900w, ${asset('/images/hero-1600.webp')} 1600w, ${asset('/images/hero-2200.webp')} 2200w`,
    width: 1600,
    height: 471,
    alt: HERO_ALT,
  },
  /** The same photo, cropped closer for phones. */
  heroPhone: {
    src: asset('/images/hero-phone-780.webp'),
    srcSet: `${asset('/images/hero-phone-780.webp')} 780w, ${asset('/images/hero-phone-1170.webp')} 1170w`,
    width: 780,
    height: 520,
    alt: HERO_ALT,
  },
  /** Beside the opening hours. */
  office: {
    src: asset('/images/window-desk-900.webp'),
    srcSet: `${asset('/images/window-desk-900.webp')} 900w, ${asset('/images/window-desk-1300.webp')} 1300w`,
    width: 900,
    height: 1337,
    alt: 'A clipboard and a pen on a wooden desk by a bright window, with a plant beside the glass',
  },
} satisfies Record<string, SiteImage>
