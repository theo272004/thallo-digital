import { heading } from '@/components/HomeNext/font';
import '@/styles/review-type.css';

/**
 * The new heading face on every page, for review (17 December).
 *
 * `next.config.ts` points `review-type` here on every build except Bluehost's,
 * so the mirror shows the whole site in it and the real site carries none of it.
 * To launch it, point it here on that one too.
 */
export const REVIEW_CLASS = `review-type ${heading.variable}`;
