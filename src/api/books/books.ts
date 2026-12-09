import type { BookEntry, Country, Rating } from '../../types';
import { supabase } from '../../utils/supabase';
import { m } from '../../paraglide/messages.js';
import { failed, made, type Made, type Problem } from '../outcome';

export type BookDraft = {
  title: string;
  author: string;
  authorCountry: string;
  /** when it was read, YYYY-MM-DD; null keeps the book's date (today for a new one) */
  readOn: string | null;
  /** an imagined place has a name (its world) and no country */
  places: { name: string; country: string | null; imagined?: boolean }[];
  goalIds: number[];
};

type BookRow = Omit<BookEntry, 'author'> & {
  author: { name: string } | null;
  authorCountry: Country | null;
};

// Supabase answers at most this many rows per request (the project's "Max rows", 1000 by default)
const PAGE_SIZE = 1000;

/**
 * Gets the books of a reader, with their author, places, and goals. The newest read come first.
 * The books are read a page at a time, so an atlas bigger than one page comes back whole.
 * The function throws an error if the books cannot be read.
 */
export const getBooks = async (userId: string): Promise<BookEntry[]> => {
  const books: BookRow[] = [];

  for (let from = 0; ; from += PAGE_SIZE) {
    const { data: page, error } = await supabase
      .from('books')
      .select(
        `
        id,
        title,
        createdAt: created_at,
        readOn: read_on,
        rating,
        author: authors( name ),
        authorCountry:countries!books_author_country_code_fkey (
          name,
          code
        ),
        places!places_book_id_fkey ( id, name, lon, lat, countryCode:country_code, bookId:book_id, imagined ),
        goals:book_goals ( goalId:goal_id )
      `
      )
      .eq('user_id', userId)
      .order('read_on', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false })
      // books logged at the same moment keep one order, so no book falls between two pages
      .order('id')
      .range(from, from + PAGE_SIZE - 1)
      .returns<BookRow[]>();

    if (error) {
      throw new Error("Couldn't load your books");
    }

    books.push(...(page ?? []));
    if (!page || page.length < PAGE_SIZE) break;
  }

  // TODO: Refactor
  return books.map(({ authorCountry, ...book }) => ({
    ...book,
    author: book.author && { ...book.author, country: authorCountry },
  }));
};

/**
 * Saves a book with its places and goals, in one call.
 * @param id - The id of the book to edit. Without it, the function adds a new book.
 * @returns The id of the saved book, or a message that the book could not be saved.
 */
export const saveBook = async (
  draft: BookDraft,
  id?: number
): Promise<Made<number>> => {
  const saved = await supabase.rpc('save_book', {
    p_book_id: id ?? null,
    p_title: draft.title,
    p_author: draft.author,
    p_author_country: draft.authorCountry,
    p_read_on: draft.readOn,
    p_places: draft.places,
    p_goal_ids: draft.goalIds,
  });

  const { error } = saved;

  if (error) console.error(error);

  return error ? failed(m.book_save_failed()) : made(saved.data as number);
};

/**
 * Rates a book, or takes its rating away.
 * @param rating - The stars, from 1 to 5. Null takes the rating away.
 * @returns Null if the rating was saved. If not, a message that it could not be saved.
 */
export const rateBook = async (
  id: number,
  rating: Rating | null
): Promise<Problem> => {
  const { error } = await supabase
    .from('books')
    .update({ rating })
    .eq('id', id);

  if (error) console.error(error);

  return error ? m.book_rate_failed() : null;
};

/**
 * Removes a book from the shelf.
 * @returns Null if the book was removed. If not, a message that it could not be removed.
 */
export const deleteBook = async (id: number): Promise<Problem> => {
  const { error } = await supabase.from('books').delete().eq('id', id);

  if (error) console.error(error);

  return error ? m.book_remove_failed() : null;
};
