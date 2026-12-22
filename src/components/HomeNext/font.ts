import { Marcellus } from 'next/font/google';

/**
 * The headings on /home-next/ only. Chosen on 17 December out of four, with
 * animalz.co as the reference: next to no serif, and easy to read.
 * Preloaded (21 December): without it the browser finds the file only after the
 * stylesheet, and a fast first load can paint the headings in the fallback face
 * and then swap them.
 */
export const heading = Marcellus({ variable: '--font-heading', weight: '400', subsets: ['latin'] });
