import type { Continent } from './utils/continents';

export type Country = {
  name: string;
  code: string;
};

export type Author = {
  name: string;
  country: Country | null;
};

/** a reader's stars for a book, one to five */
export type Rating = 1 | 2 | 3 | 4 | 5;

export type BookEntry = {
  /** the database's numeric id (bigint) */
  id: number;
  title: string;
  /** when it was logged */
  createdAt?: string;
  /** when it was read, YYYY-MM-DD; null on rows saved before read_on existed */
  readOn?: string | null;
  author: Author | null;
  /** the reader's stars; null or missing when they haven't rated it */
  rating?: Rating | null;
  places: Place[];
  goals: {
    goalId: number;
  }[];
};

export type CountryGroup = {
  code: string;
  name: string;
  books: BookEntry[];
};

export type CountryData = {
  [countryCode: string]: CountryGroup;
};

export type Place = {
  id: number;
  name: string;
  lon: number;
  lat: number;
  countryCode?: string | null;
  bookId: number;
  /** not on any map: name is the imagined world, and there is no country */
  imagined?: boolean;
};

/** a book read from an imported reading list, before it is saved */
export type ImportedBook = {
  title: string;
  author: string;
  authorCountry: string;
  /** YYYY-MM-DD; null is today */
  readOn: string | null;
  places: { name: string; country: string | null; imagined?: boolean }[];
};

export type World = {
  id: string;
  name: string;
};

export type GoalKind = 'region' | 'countries' | 'theme';

export type Goal = {
  id: number;
  kind: GoalKind;
  name: string;
  continent: Continent | null;
  countryCodes: string[] | null;
  target: number | null;
  reachedOn: string | null;
};

export type Profile = {
  displayName: string;
  handle: string | null;
  createdAt: string;
  /** shows Beyond the map: the imagined worlds on Home and in Log a book */
  showWorlds: boolean;
};

export type NextRead = {
  id: number;
  title: string;
  author: string | null;
  /** where the author is from */
  authorCountry: string | null;
  /** where the story is set */
  setCountry: string | null;
  /** the reader's order: lower comes first */
  position: number;
  createdAt: string;
};

export type Geo = { id: string; rsmKey: string };
