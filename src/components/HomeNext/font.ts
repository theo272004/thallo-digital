import { Hedvig_Letters_Serif, Marcellus, Newsreader, Proza_Libre } from 'next/font/google';

/**
 * Heading faces on trial for /home-next/ only (17 December). The reference is
 * animalz.co, set in Souvenir: small soft serifs, an even stroke. These go from
 * small serifs to none. FontSwitch picks between them; once one is chosen the
 * others, and the switch, go.
 */
const one = Hedvig_Letters_Serif({ variable: '--font-h1', weight: '400', subsets: ['latin'], preload: false });
const two = Marcellus({ variable: '--font-h2', weight: '400', subsets: ['latin'], preload: false });
const three = Proza_Libre({ variable: '--font-h3', weight: ['400'], subsets: ['latin'], preload: false });
const before = Newsreader({ variable: '--font-h4', axes: ['opsz'], subsets: ['latin'], preload: false });

export const FONT_VARS = [one, two, three, before].map((f) => f.variable).join(' ');
