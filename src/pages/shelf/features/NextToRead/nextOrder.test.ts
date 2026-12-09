import { describe, expect, it } from 'vitest';

import type { NextRead } from '../../../../types';
import { endPosition, swapPlaces, toTop } from './nextOrder';

const next = (id: number, position: number): NextRead => ({
  id,
  title: `Book ${id}`,
  author: null,
  authorCountry: null,
  setCountry: null,
  position,
  createdAt: '2026-12-01',
});

const ids = (list: NextRead[]) => list.map((item) => item.id);

describe('swapPlaces', () => {
  const list = [next(1, 10), next(2, 20), next(3, 30)];

  it('moves an item up by swapping positions with the one above', () => {
    const swap = swapPlaces(list, list[1], 'up');

    expect(ids(swap!.list)).toEqual([2, 1, 3]);
    expect(swap!.at).toBe(0);

    expect(swap!.places).toEqual([
      { id: 2, position: 10 },
      { id: 1, position: 20 },
    ]);
  });

  it('moves an item down', () => {
    const swap = swapPlaces(list, list[1], 'down');

    expect(ids(swap!.list)).toEqual([1, 3, 2]);
    expect(swap!.at).toBe(2);
  });

  it('does nothing at the edge of the list', () => {
    expect(swapPlaces(list, list[0], 'up')).toBeNull();
    expect(swapPlaces(list, list[2], 'down')).toBeNull();
  });

  it('still moves past a neighbour with the same position', () => {
    const tied = [next(1, 10), next(2, 20), next(3, 20)];
    const swap = swapPlaces(tied, tied[2], 'up');

    expect(swap!.places).toEqual([
      { id: 3, position: 15 },
      { id: 2, position: 20 },
    ]);
  });
});

describe('toTop', () => {
  const list = [next(1, 10), next(2, 20), next(3, 30)];

  it('puts an item first, one below the first position', () => {
    const top = toTop(list, list[2]);

    expect(ids(top!.list)).toEqual([3, 1, 2]);
    expect(top!.places).toEqual([{ id: 3, position: 9 }]);
  });

  it('leaves the first item where it is', () => {
    expect(toTop(list, list[0])).toBeNull();
  });
});

describe('endPosition', () => {
  it('goes one past the last item', () => {
    expect(endPosition([next(1, 10), next(2, 20)])).toBe(21);
  });

  it('starts at one on an empty list', () => {
    expect(endPosition([])).toBe(1);
  });
});
