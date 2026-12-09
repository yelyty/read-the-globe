import { useMemo, useRef, useState } from 'react';
import { getRouteApi } from '@tanstack/react-router';
import { ArrowDownIcon, PushPinIcon } from '@phosphor-icons/react';

import type { BookEntry, Goal } from '../../../../types';
import type { Marks } from '../../../../utils/atlasMarks';
import { m } from '../../../../paraglide/messages.js';
import { useStatus } from '../../../../hooks/useStatus';
import ButtonLink from '../../../../components/Button/ButtonLink';
import * as styles from '../../ShelfPage.css';
import { searchHint } from '../../utils/searchHint';
import { shelfQuery, shelfYears } from '../../utils/shelfQuery';
import { PAGE, useShelfFilters } from './useShelfFilters';
import ContinentGap from './ContinentGap';
import CountryPanel from './CountryPanel';
import ShelfEmpty from './ShelfEmpty';
import ShelfKey from './ShelfKey';
import ShelfList from './ShelfList';
import ShelfSort from './ShelfSort';
import ShelfToolbar from './ShelfToolbar';

const shelfRoute = getRouteApi('/app/shelf');

type ShelfReadProps = {
  books: BookEntry[];
  goals: Goal[];
  names: Record<string, string>;
  marks: Marks;
};

/**
 * Shows the Read tab: the search and the filters, the page of a country when ?country= is set, and the books by year.
 */
const ShelfRead = ({ books, goals, names, marks }: ShelfReadProps) => {
  const { country, q: linkedQuery } = shelfRoute.useSearch();
  const searchRef = useRef<HTMLInputElement>(null);
  const filters = useShelfFilters({ country, linkedQuery, searchRef });
  const status = useStatus();

  const imported = (text: string) => status.show({ text });
  const name = (code?: string) => (code ? (names[code] ?? '') : '');

  // one place per visit: it changes when the reader comes back, not while they type
  const [hint] = useState(() => searchHint(books, Math.random()));

  const years = useMemo(() => shelfYears(books), [books]);

  const goal = goals.find(
    (candidate) => String(candidate.id) === filters.goalId
  );

  const { list, unfiltered, invite } = shelfQuery(
    books,
    {
      query: filters.query,
      country,
      continent: filters.continent,
      mark: filters.mark,
      year: filters.year,
      goal,
      sort: filters.sort,
    },
    { names, marks }
  );

  const here = country ? marks[country] : undefined;

  // a country's panel already names its marks, so the key would say it twice
  const showKey = list.length > 0 && !(country && here);
  // one book has no order to change
  const canSort = list.length > 1;

  // the dashed ring of an imagined world needs a word in the key only when a listed book has one
  const imagined = list.some((book) =>
    book.places.some((place) => place.imagined && place.name)
  );

  // only the continent narrows the shelf and nothing is left: that part of the atlas is still blank
  const gap =
    !list.length &&
    !filters.term &&
    !country &&
    !filters.mark &&
    !filters.year &&
    !filters.goalId
      ? filters.continent
      : '';

  // nothing found: the way out depends on whether filters narrow the search too
  const query = filters.query.trim();
  const filtered = filters.activeCount > 0 || Boolean(country);

  const noMatch = !filters.term
    ? m.shelf_nothing_matches()
    : filtered
      ? m.shelf_no_match_filtered({ query })
      : m.shelf_no_match({ query });

  if (!books.length) return <ShelfEmpty onImported={imported} />;

  return (
    <>
      <ShelfToolbar
        filters={filters}
        searchRef={searchRef}
        years={years}
        goals={goals}
        country={country}
        hint={hint}
      />

      {country && here && (
        <CountryPanel code={country} name={name(country)} mark={here} />
      )}

      {/* the key and the order belong to the list, so they sit right above it.
          Importing a reading list is on the empty shelf and in Account, not above the list on every visit */}
      {(showKey || canSort) && (
        <div className={styles.listHead}>
          {showKey && <ShelfKey imagined={imagined} />}
          {canSort && (
            <ShelfSort
              className={styles.sort}
              sort={filters.sort}
              onChange={filters.changeSort}
            />
          )}
        </div>
      )}

      {list.length ? (
        <ShelfList
          books={books}
          list={list}
          years={years}
          sort={filters.sort}
          unfiltered={unfiltered}
          shown={filters.shown}
          names={names}
        />
      ) : invite ? (
        <div className={styles.emptyNote}>
          <p>{m.shelf_invite_none({ country: name(invite) })}</p>
          <ButtonLink
            variant="link"
            underline
            to="."
            search={(prev) => ({ ...prev, log: true, country: invite })}
          >
            <PushPinIcon aria-hidden="true" />
            {m.shelf_invite_log({ country: name(invite) })}
          </ButtonLink>
        </div>
      ) : gap ? (
        <ContinentGap continent={gap} />
      ) : (
        <p className={styles.emptyNote}>{noMatch}</p>
      )}
      {list.length > filters.shown && (
        <button
          type="button"
          className={styles.moreBtn}
          onClick={filters.showMore}
        >
          <ArrowDownIcon aria-hidden="true" />
          {m.shelf_show_more({
            count: Math.min(PAGE, list.length - filters.shown),
          })}
        </button>
      )}
    </>
  );
};

export default ShelfRead;
