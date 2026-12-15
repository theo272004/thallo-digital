import type { Metadata } from 'next';
import HomeNext from '@/components/HomeNext';

/**
 * /home-next/ — the next home page, under review. Mirror only: noindex, out of
 * the sitemap, and deploy-bluehost.yml removes it from the live upload.
 */
export const metadata: Metadata = {
  title: 'Home under review',
  robots: { index: false, follow: false },
};

export default function HomeNextPage() {
  return <HomeNext />;
}
