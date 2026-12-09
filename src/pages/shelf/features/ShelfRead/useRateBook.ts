import { useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import type { BookEntry, Rating } from '../../../../types';
import { rateBook } from '../../../../api/books/books';
import { booksQuery } from '../../../../api/queries';
import { useReaderId } from '../../../../hooks/useReader';
import { useStatus } from '../../../../hooks/useStatus';

/**
 * Gets the function that rates a book of the signed-in reader, or takes its rating away.
 * The stars change at once; if the rating can't be saved, they go back and the status bar says why.
 */
export const useRateBook = () => {
  const readerId = useReaderId();
  const queryClient = useQueryClient();
  const status = useStatus();

  return useCallback(
    async (book: BookEntry, rating: Rating | null) => {
      const { queryKey } = booksQuery(readerId);

      const setRating = (stars: Rating | null) =>
        queryClient.setQueryData(queryKey, (books) =>
          books?.map((entry) =>
            entry.id === book.id ? { ...entry, rating: stars } : entry
          )
        );

      setRating(rating);

      const problem = await rateBook(book.id, rating);

      if (problem) {
        setRating(book.rating ?? null);
        status.show({ text: problem });
      }
    },
    [queryClient, readerId, status]
  );
};
