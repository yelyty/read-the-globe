import { describe, expect, it } from 'vitest';

import type { BookEntry } from '../../../types';
import { searchHint } from './searchHint';

const book = (...names: string[]) =>
  ({
    places: names.map((name, i) => ({
      id: i,
      name,
      lon: 0,
      lat: 0,
      bookId: 1,
    })),
  }) as unknown as BookEntry;

describe('searchHint', () => {
  it('picks a place from the books', () => {
    expect(searchHint([book('Hokkaido'), book('Lagos')], 0)).toBe('Hokkaido');
    expect(searchHint([book('Hokkaido'), book('Lagos')], 0.99)).toBe('Lagos');
  });

  it('counts a place named in two books once', () => {
    expect(searchHint([book('Lagos'), book('Lagos'), book('Kyiv')], 0.6)).toBe(
      'Kyiv'
    );
  });

  it('skips names too long for the search box', () => {
    expect(searchHint([book('Llanfairpwllgwyngyll', 'Oslo')], 0)).toBe('Oslo');
  });

  it('gives nothing when no book lists a place', () => {
    expect(searchHint([book(), book('  ')], 0.5)).toBeNull();
  });
});
