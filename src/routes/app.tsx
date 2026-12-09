import { createFileRoute, redirect } from '@tanstack/react-router';

import AppLayout from '../layout/AppLayout/AppLayout';
import {
  booksQuery,
  goalsQuery,
  profileQuery,
  worldsQuery,
} from '../api/queries';
import { isContinent, type Continent } from '../utils/continents';
import { m } from '../paraglide/messages.js';
import { searchId } from './-utils/searchId';

type AppSearch = {
  log?: true;
  /** Log a book with a place in this country filled in (on the Shelf it is also the country filter) */
  country?: string;
  /** Log a book with a place in this imagined world filled in */
  world?: string;
  /** Log a book from the Shelf's blank continent: the form asks for a book set there */
  continent?: Continent;
  edit?: number;
  next?: number;
};

export const Route = createFileRoute('/app')({
  validateSearch: (search: Record<string, unknown>): AppSearch => ({
    log: search.log === true ? true : undefined,
    edit: searchId(search.edit),
    next: searchId(search.next),
    country: typeof search.country === 'string' ? search.country : undefined,
    world: typeof search.world === 'string' ? search.world : undefined,
    continent: isContinent(search.continent) ? search.continent : undefined,
  }),
  beforeLoad: ({ context, location }) => {
    const { user } = context.auth;

    if (!user) {
      throw redirect({ to: '/', search: { redirect: location.href } });
    }

    return { readerId: user.id };
  },
  // every /app page reads these (useBooks, useGoals, useWorlds, useShowWorlds); they're in the cache before it shows
  loader: async ({ context: { queryClient, readerId } }) => {
    await Promise.all([
      queryClient.ensureQueryData(booksQuery(readerId)),
      queryClient.ensureQueryData(goalsQuery(readerId)),
      queryClient.ensureQueryData(worldsQuery(readerId)),
      queryClient.ensureQueryData(profileQuery(readerId)),
    ]);
  },
  //   TODO: Create error component
  errorComponent: () => <p>{m.common_try_again()}</p>,
  component: AppLayout,
});
