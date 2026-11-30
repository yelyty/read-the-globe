import { describe, expect, it } from 'vitest';

import { findMarkFrame } from './utils';

describe('findMarkFrame', () => {
  it('returns null when there are no marks', () => {
    expect(findMarkFrame([], 500)).toBeNull();
  });

  it('centres a single mark', () => {
    expect(findMarkFrame([200], 500)).toBe(200);
  });

  it('centres the densest group of marks', () => {
    expect(findMarkFrame([100, 120, 140, 400, 420], 200)).toBe(120);
  });

  it('does not mutate the input', () => {
    const positions = [300, 100, 200];

    findMarkFrame(positions, 500);

    expect(positions).toEqual([300, 100, 200]);
  });
});
