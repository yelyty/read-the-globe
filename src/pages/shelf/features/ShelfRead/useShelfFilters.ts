import { useState, type ChangeEvent, type RefObject } from 'react';
import { useNavigate } from '@tanstack/react-router';

import type { Continent } from '../../../../utils/continents';
import type { Mark, Sort } from '../../utils/shelfQuery';

// the shelf shows this many books, and this many more at each Show more
export const PAGE = 100;

type ShelfFiltersArgs = {
  /** the country page's code, from the address */
  country?: string;
  /** a search a link brought along (?q=) */
  linkedQuery?: string;
  /** the search box, which Clear focuses */
  searchRef: RefObject<HTMLInputElement | null>;
};

/**
 * Keeps the search, the filters, the sort, and how much of the list the Read tab shows.
 * A new search, filter, or sort shows the list from the top again.
 */
export const useShelfFilters = ({
  country,
  linkedQuery,
  searchRef,
}: ShelfFiltersArgs) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState(linkedQuery ?? '');
  const [continent, setContinent] = useState<Continent | ''>('');
  const [mark, setMark] = useState<Mark>('');
  const [year, setYear] = useState('');
  const [goalId, setGoalId] = useState('');
  const [sort, setSort] = useState<Sort>('new');
  const [shown, setShown] = useState(PAGE);

  const term = query.trim().toLowerCase();
  // the choices behind the Filters button; the search and the order stay in view, so they don't count
  const activeCount = [continent, mark, year, goalId].filter(Boolean).length;

  // the sort isn't a filter: Clear leaves the order as the reader chose it.
  // A country page has its own way back, The whole shelf, so the country alone doesn't need Clear
  const canClear = Boolean(term || continent || mark || year || goalId);

  const reset = () => setShown(PAGE);

  const clear = () => {
    setQuery('');
    setContinent('');
    setMark('');
    setYear('');
    setGoalId('');
    reset();
    // a search a link brought along leaves the address too; the country page stays
    if (linkedQuery)
      navigate({ to: '/app/shelf', search: country ? { country } : {} });
    searchRef.current?.focus();
  };

  const changeQuery = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
    reset();
  };

  // with no continent and no country, the mark filter has nothing to narrow
  const changeContinent = (next: Continent | '') => {
    setContinent(next);
    if (!next && !country) setMark('');
    reset();
  };

  const changeMark = (next: Mark) => {
    setMark(next);
    reset();
  };

  const changeYear = (next: string) => {
    setYear(next);
    reset();
  };

  const changeGoal = (next: string) => {
    setGoalId(next);
    reset();
  };

  const changeSort = (next: Sort) => {
    setSort(next);
    reset();
  };

  const showMore = () => setShown((count) => count + PAGE);

  return {
    query,
    term,
    continent,
    mark,
    year,
    goalId,
    sort,
    shown,
    activeCount,
    canClear,
    clear,
    changeQuery,
    changeContinent,
    changeMark,
    changeYear,
    changeGoal,
    changeSort,
    showMore,
  };
};

export type ShelfFilterState = ReturnType<typeof useShelfFilters>;
