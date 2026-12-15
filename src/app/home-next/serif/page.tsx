import type { Metadata } from 'next';
import HomeNext from '@/components/HomeNext';

/** The same page with its headings in Instrument Serif, to compare. */
export const metadata: Metadata = {
  title: 'Home under review, serif',
  robots: { index: false, follow: false },
};

export default function HomeNextSerifPage() {
  return <HomeNext serif />;
}
