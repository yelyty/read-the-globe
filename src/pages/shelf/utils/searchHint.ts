import type { BookEntry } from '../../../types';

// longer names would push the hint past a phone's search box
const MAX_HINT_LENGTH = 14;

/**
 * Picks a place from the reader's own books to suggest in the Shelf search, so the reader learns that places can be searched.
 * @param books - The reader's books.
 * @param random - A number from 0 up to 1, for example Math.random().
 * @returns A place name, or null when no book lists a place short enough to fit.
 */
export function searchHint(books: BookEntry[], random: number): string | null {
  const names = [
    ...new Set(
      books.flatMap((book) => book.places.map((place) => place.name.trim()))
    ),
  ].filter((name) => name && name.length <= MAX_HINT_LENGTH);

  if (!names.length) return null;

  return names[Math.floor(random * names.length)];
}
