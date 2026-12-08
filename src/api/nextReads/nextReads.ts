import type { NextRead } from '../../types';
import { supabase } from '../../utils/supabase';
import { m } from '../../paraglide/messages.js';
import { failed, made, type Made, type Problem } from '../outcome';

const FIELDS =
  'id, title, author, authorCountry:author_country, setCountry:set_country, position, createdAt:created_at';

/** What the reader types for a next read: everything but its id, place in the list and date */
export type NextReadDraft = Pick<
  NextRead,
  'title' | 'author' | 'authorCountry' | 'setCountry'
>;

/**
 * Gets the next reads of a reader, in the reader's order. Items with the same position come newest first.
 * If the list cannot be read, the function gives an empty list, so the rest of the Shelf page still shows.
 * @returns The list, and `failed: true` if it could not be read.
 */
export const getNextReads = async (
  userId: string
): Promise<{ items: NextRead[]; failed: boolean }> => {
  const { data, error } = await supabase
    .from('next_reads')
    .select(FIELDS)
    .eq('user_id', userId)
    .order('position', { ascending: true })
    .order('created_at', { ascending: false })
    .returns<NextRead[]>();

  if (error) console.error(error);

  return { items: data ?? [], failed: !!error };
};

/**
 * Adds a book to the next reads. Without a position it goes to the top of the list.
 * @param item - The book, and the position to put it back at, for an undo.
 * @returns The new next read, or a message that it could not be saved.
 */
export const addNextRead = async (
  item: NextReadDraft & Partial<Pick<NextRead, 'position'>>
): Promise<Made<NextRead>> => {
  const { data, error } = await supabase
    .from('next_reads')
    .insert({
      title: item.title,
      author: item.author,
      author_country: item.authorCountry,
      set_country: item.setCountry,
      ...(item.position === undefined ? {} : { position: item.position }),
    })
    .select(FIELDS)
    .single<NextRead>();

  if (error) console.error(error);

  return data ? made(data) : failed(m.next_save_failed());
};

/**
 * Changes the title, author or countries of a next read. Its place in the list stays.
 * @returns The changed next read, or a message that it could not be saved.
 */
export const updateNextRead = async (
  id: number,
  item: NextReadDraft
): Promise<Made<NextRead>> => {
  const { data, error } = await supabase
    .from('next_reads')
    .update({
      title: item.title,
      author: item.author,
      author_country: item.authorCountry,
      set_country: item.setCountry,
    })
    .eq('id', id)
    .select(FIELDS)
    .single<NextRead>();

  if (error) console.error(error);

  return data ? made(data) : failed(m.next_save_failed());
};

/**
 * Moves next reads to new places in the list.
 * @param places - The items to move, each with its new position.
 * @param title - The title of the book the reader moved, for the message.
 * @returns Null if all moved. If not, a message with the title of the book.
 */
export const placeNextReads = async (
  places: Pick<NextRead, 'id' | 'position'>[],
  title: string
): Promise<Problem> => {
  const results = await Promise.all(
    places.map((place) =>
      supabase
        .from('next_reads')
        .update({ position: place.position })
        .eq('id', place.id)
    )
  );

  const error = results.find((result) => result.error)?.error;

  if (error) console.error(error);

  return error ? m.next_move_failed({ title }) : null;
};

/**
 * Removes a book from the next reads.
 * @returns Null if it was removed. If not, a message with the title of the book.
 */
export const removeNextRead = async (
  item: Pick<NextRead, 'id' | 'title'>
): Promise<Problem> => {
  const { error } = await supabase
    .from('next_reads')
    .delete()
    .eq('id', item.id);

  if (error) console.error(error);

  return error ? m.next_remove_failed({ title: item.title }) : null;
};
