import type { ReactNode } from 'react';
import { PencilSimpleIcon } from '@phosphor-icons/react';

import type { BookEntry } from '../../types';
import { readDate } from '../../utils/readDate';
import { m } from '../../paraglide/messages.js';
import { isoYearMonth } from '../../utils/isoDate';
import { formatMonth } from '../../utils/formatDate';
import BookCover from '../BookCover/BookCover';
import ButtonLink from '../Button/ButtonLink';
import MarkDot from '../MarkDot/MarkDot';
import * as styles from './BookRow.css';
import BookPlace from './BookPlace';

type BookRowProps = {
  book: BookEntry;
  names: Record<string, string>;
  /** the reader's stars for the book, in a column of their own before the edit button */
  rating?: ReactNode;
};

/**
 * Shows one book in a list: its cover, title, author, places, and imagined worlds.
 * @param names - The country names, by country code.
 * @param rating - The stars to show beside the book. Without it, the row has no rating column.
 */
const BookRow = ({ book, names, rating }: BookRowProps) => {
  const places = (book.places ?? []).filter(
    (place) => !place.imagined && (place.name || place.countryCode)
  );

  const worlds = (book.places ?? []).filter(
    (place) => place.imagined && place.name
  );

  // "No places listed" only fills a column that would be empty: beside the author's country it would crowd out the places
  const unplaced = !places.length && !worlds.length && !book.author?.country;

  const worldNames = worlds.map((world) => world.name).join(', ');
  const editLabel = m.book_edit({ title: book.title });

  return (
    <li className={styles.row} data-rated={rating ? true : undefined}>
      <div className={styles.rowMain}>
        <BookCover
          title={book.title}
          author={book.author?.name}
          className={styles.cover}
        />
        <span className={styles.rowTitle}>{book.title}</span>
        <span className={styles.rowAuthor}>
          {book.author?.name}
          {readDate(book) && (
            <time dateTime={isoYearMonth(readDate(book))}>
              {formatMonth(readDate(book))}
            </time>
          )}
        </span>
      </div>
      <div className={styles.rowMarks}>
        {places.length ? (
          <span className={styles.mark}>
            <MarkDot kind="set" />
            <span>
              <span className={styles.srOnly}>{m.book_set_in()} </span>
              {places.map((place, i) => (
                <BookPlace
                  key={place.id}
                  place={place}
                  names={names}
                  first={i === 0}
                />
              ))}
            </span>
          </span>
        ) : (
          unplaced && (
            <span className={styles.markNone}>{m.book_no_places()}</span>
          )
        )}
        {worlds.length > 0 && (
          <span className={styles.mark}>
            <MarkDot kind="imagined" />
            <span>
              <span className={styles.srOnly}>{m.book_set_in_world()} </span>
              {worldNames}
              <em className={styles.markCountry}> · {m.book_imagined()}</em>
            </span>
          </span>
        )}
        {book.author?.country && (
          <span className={styles.mark}>
            <MarkDot kind="author" />
            <span>
              <span className={styles.srOnly}>{m.book_author_from()} </span>
              {names[book.author.country.code] ?? book.author.country.name}
            </span>
          </span>
        )}
      </div>
      {rating && <div className={styles.rowRating}>{rating}</div>}
      <div className={styles.rowSide}>
        <ButtonLink
          variant="icon"
          to="."
          search={(prev) => ({ ...prev, edit: book.id })}
          aria-label={editLabel}
          title={editLabel}
        >
          <PencilSimpleIcon aria-hidden="true" />
        </ButtonLink>
      </div>
    </li>
  );
};

export default BookRow;
