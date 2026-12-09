import { describe, expect, it } from 'vitest';

import { STARS } from './stars';

describe('STARS', () => {
  it('counts from one star to five', () => {
    expect(STARS).toEqual([1, 2, 3, 4, 5]);
  });
});
