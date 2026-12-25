/**
 * Single source of truth for the photography direction.
 * Every frame shares: warm tungsten light (~2700K), deep detailed shadows,
 * dark oak + aged bronze textures, amber-champagne grade, shallow depth of field.
 *
 * Pending shoots (drop the file in /public/images and add a frame here):
 *   chef-at-hearth portrait, limestone cellar, dining room, chef's counter,
 *   private cellar table.
 */
export interface Photograph {
  src: string;
  alt: string;
  /** CSS object-position for art-directed crops. */
  position?: string;
}

export interface GalleryFrame extends Photograph {
  index: string;
  title: string;
  subtitle: string;
  caption: string;
}

export const HERO_PHOTO: Photograph = {
  src: "/images/hero.jpg",
  alt: "A plated course beside a candle and amber wine glass on a dark oak table at Aurelia",
  position: "65% 50%",
};

export const CHEF_PHOTO: Photograph = {
  src: "/images/gallery-hearth.jpg",
  alt: "A dry-aged ribeye searing over glowing white-oak embers on a bronze grill grate",
  position: "42% 50%",
};

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    index: "01",
    title: "The White-Oak Hearth",
    subtitle: "Live ember roasting",
    caption: "Every cut finishes over seasoned white oak, never gas.",
    src: "/images/gallery-hearth.jpg",
    alt: "A dry-aged ribeye searing over glowing white-oak embers on a bronze grill grate",
  },
  {
    index: "02",
    title: "The Aging Room",
    subtitle: "45 days, Himalayan salt",
    caption: "A glass-walled chamber where marbling turns nutty and deep.",
    src: "/images/gallery-aging.jpg",
    alt: "Primal cuts of beef hanging beside blocks of pink Himalayan salt",
  },
  {
    index: "03",
    title: "The Table",
    subtitle: "Candle, oak and bronze",
    caption: "Smoked oak, brass light and nothing that asks for attention.",
    src: "/images/hero.jpg",
    alt: "A plated course beside a candle and amber wine glass on a dark oak table",
    position: "78% 60%",
  },
];

export const EXPERIENCE_PHOTOS = {
  counter: {
    src: "/images/dishes/a5-wagyu-ribeye.jpg",
    alt: "The charred A5 wagyu ribeye course as plated at the chef's counter",
    position: "50% 55%",
  },
  cellar: {
    src: "/images/hero.jpg",
    alt: "A candlelit table set with an amber wine glass, as laid for private dining",
    position: "88% 55%",
  },
} satisfies Record<string, Photograph>;

export const dishPhoto = (id: string) => `/images/dishes/${id}.jpg`;
