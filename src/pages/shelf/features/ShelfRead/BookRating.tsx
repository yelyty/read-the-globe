import type { BookEntry, Rating } from '../../../../types';
import { m } from '../../../../paraglide/messages.js';
import StarRating from '../../../../components/StarRating/StarRating';
import { useRateBook } from './useRateBook';

type BookRatingProps = { book: BookEntry };

/**
 * Shows the reader's stars for a book on the Shelf, and saves a new rating when they press a star.
 */
const BookRating = ({ book }: BookRatingProps) => {
  const rate = useRateBook();

  const handleChange = (rating: Rating | null) => rate(book, rating);

  return (
    <StarRating
      value={book.rating ?? null}
      label={m.rating_label({ title: book.title })}
      onChange={handleChange}
    />
  );
};

export default BookRating;
