import type { ImageMetadata } from 'astro';
import rainbowMirrorImg from '../assets/art/rainbow-mirror.jpg';
import coralSunburstImg from '../assets/art/coral-sunburst-mirror.jpg';
import turquoiseMandalaImg from '../assets/art/turquoise-mandala.jpg';
import bluePeacockImg from '../assets/art/blue-peacock-mirrors.jpg';

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  size: string;
  price: string;
  image: ImageMetadata;
  alt: string;
}

export interface OrderStep {
  number: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: 'BinduPop',
  instagramHandle: '@pri.art.47',
  instagramUrl: 'https://www.instagram.com/pri.art.47/',
  email: 'priyanshibhatt47@gmail.com',
  whatsapp: '+91 88658 30701',
  artistName: 'Priyanshi Bhatt',
  artistStory:
    'What began as a quiet love for colour and symmetry grew into a practice of hand-dotted mirrors and wall art made to brighten everyday spaces.',
  copyright: '© 2026 BinduPop',
} as const;

export const CUSTOM_ORDER_STEPS: readonly OrderStep[] = [
  {
    number: '1',
    title: 'Pick your colours',
    description: 'Share the size and the colours of your room.',
  },
  {
    number: '2',
    title: 'Watch it grow',
    description: 'Get progress photos while it is painted.',
  },
  {
    number: '3',
    title: 'Hang it up',
    description: 'Your piece arrives packed with care.',
  },
];

/**
 * Gallery items live in this single list.
 * To add a new artwork:
 * 1. Save your photo in src/assets/art/
 * 2. Import it at the top of this file
 * 3. Add one entry to GALLERY_ITEMS below
 */
export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: 'rainbow-mirror',
    title: 'Rainbow mirror',
    description: 'Coral, marigold, green and lilac petals.',
    size: 'Custom sizes',
    price: 'made to order',
    image: rainbowMirrorImg,
    alt: 'Hand-painted round rainbow mandala mirror with concentric rings of coral, marigold yellow, teal green, and lilac dot petals.',
  },
  {
    id: 'coral-sunburst-mirror',
    title: 'Coral sunburst mirror',
    description: 'Pink fans, teal dots and little mirror diamonds.',
    size: 'Custom sizes',
    price: 'made to order',
    image: coralSunburstImg,
    alt: 'Hand-painted round coral sunburst mandala mirror featuring coral pink fan petals, teal dot accents, and small diamond mirror inlays.',
  },
  {
    id: 'turquoise-mandala',
    title: 'Turquoise mandala',
    description: 'Teal to sea foam, in layers of dots.',
    size: 'Custom sizes',
    price: 'made to order',
    image: turquoiseMandalaImg,
    alt: 'Hand-painted turquoise mandala wall art with layered radial petals fading from deep teal to sea foam and white.',
  },
  {
    id: 'blue-peacock-mirrors',
    title: 'Blue peacock mirrors',
    description: 'Feather borders in cobalt, sky and white.',
    size: 'Custom sizes',
    price: 'made to order',
    image: bluePeacockImg,
    alt: 'Pair of hand-painted blue peacock mandala mirrors with layered cobalt, sky blue, and white feather-like dot borders.',
  },
];
