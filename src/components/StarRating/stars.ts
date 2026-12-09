import type { Rating } from '../../types';

// the most stars a book can have
const MAX_STARS = 5;

/** the stars of a rating, from one to five, in the order they show */
export const STARS = Array.from(
  { length: MAX_STARS },
  (_star, i) => (i + 1) as Rating
);
