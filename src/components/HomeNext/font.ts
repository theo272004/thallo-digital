import { Marcellus } from 'next/font/google';

/**
 * The headings on /home-next/ only. Chosen on 17 December out of four, with
 * animalz.co as the reference: next to no serif, and easy to read.
 */
export const heading = Marcellus({ variable: '--font-heading', weight: '400', subsets: ['latin'], preload: false });
