import { useMemo, useState } from 'react';

import type { BookEntry } from '../../../../types';
import { list as bookList } from '../../../../components/BookRow/BookRow.css';
import * as styles from '../../ShelfPage.css';
import { yearNotes, type Sort } from '../../utils/shelfQuery';
import ShelfEntry from './ShelfEntry';

type ShelfListProps = {
  /** every book on the shelf, for each year's note */
  books: BookEntry[];
  /** the books the search and filters let through, in order */
  list: BookEntry[];
  /** the years with books, newest first */
  years: string[];
  sort: Sort;
  /** nothing narrows the list, so years can fold */
  unfiltered: boolean;
  /** how many of the list are shown */
  shown: number;
  names: Record<string, string>;
};

/**
 * Shows the books, newest first, under the headings of their years. A folded year hides its books.
 * The earlier years start folded. This year and the newest year with a book start open.
 */
const ShelfList = ({
  books,
  list,
  years,
  sort,
  unfiltered,
  shown,
  names,
}: ShelfListProps) => {
  // earlier years start folded; this year and the newest logged year stay open
  const [folded, setFolded] = useState(
    () =>
      new Set(
        years.filter(
          (shelfYear) =>
            shelfYear !== String(new Date().getFullYear()) &&
            shelfYear !== years[0]
        )
      )
  );

  // each year's line says where that year's reading went: books and countries.
  // Searched or filtered, it counts only what's listed, so the line still tells the truth
  const notes = useMemo(
    () => yearNotes(unfiltered ? books : list),
    [unfiltered, books, list]
  );

  const handleYearToggle = (shelfYear: string) =>
    setFolded((prev) => {
      const next = new Set(prev);

      if (next.has(shelfYear)) next.delete(shelfYear);
      else next.add(shelfYear);

      return next;
    });

  return (
    <ul className={`${bookList} ${styles.shelfList}`}>
      {list.slice(0, shown).map((book, i) => (
        <ShelfEntry
          key={book.id}
          book={book}
          previous={list[i - 1]}
          byYear={sort === 'new'}
          foldable={unfiltered}
          folded={folded}
          notes={notes}
          names={names}
          onYearToggle={handleYearToggle}
        />
      ))}
    </ul>
  );
};

export default ShelfList;
