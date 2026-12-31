/**
 * EDIT THE WORK SECTION HERE.
 *
 * Every entry below is a made-up sample, and the site says so. To swap in a
 * real project:
 *   1. Put a tall screenshot in public/work, about 800 x 1400 px, as WebP or AVIF.
 *   2. Replace an entry with:
 *      { title: 'Client name', kind: 'Website', image: '/work/client.webp',
 *        alt: 'Home page of ...', url: 'https://...' }
 * When no samples are left, the "these are samples" line disappears by itself.
 */
export type Project = {
  title: string;
  kind: 'Website' | 'Email';
  alt: string;
  url?: string;
} & ({ sample: SampleName; image?: never } | { image: string; sample?: never });

export type SampleName = 'bakery' | 'skincare' | 'architect' | 'coffee' | 'music' | 'plants';

export const projects: Project[] = [
  { title: 'Neighbourhood bakery', kind: 'Website', sample: 'bakery', alt: 'Sample bakery home page in pink and red with loaves on a shelf' },
  { title: 'Skincare welcome', kind: 'Email', sample: 'skincare', alt: 'Sample welcome email in sage green with a dropper bottle' },
  { title: 'Architecture studio', kind: 'Website', sample: 'architect', alt: 'Sample architecture studio home page with a line-drawn tower' },
  { title: 'Coffee on its way', kind: 'Email', sample: 'coffee', alt: 'Sample shipping email in dark brown and orange with a coffee bag' },
  { title: 'Music school', kind: 'Website', sample: 'music', alt: 'Sample music school home page in yellow with a large record' },
  { title: 'Plant shop sale', kind: 'Email', sample: 'plants', alt: 'Sample sale email in deep green with broad leaves' },
];
