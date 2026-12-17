import { Newsreader } from 'next/font/google';

/**
 * The headings on /home-next/ only: the draft's own face. Wider and heavier in
 * the stroke than Instrument Serif, so a title reads at a glance (16 December).
 */
export const heading = Newsreader({
  variable: '--font-heading',
  axes: ['opsz'],
  style: ['normal'],
  subsets: ['latin'],
  preload: false,
});
