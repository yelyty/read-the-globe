import { beforeEach, describe, expect, it, vi } from 'vitest';

import { callsOf, fail, resetStub } from '../../testing/supabaseStub';
import { m } from '../../paraglide/messages.js';

vi.mock('../../utils/supabase', () => import('../../testing/supabaseStub'));

const { rateBook } = await import('./books');

beforeEach(() => {
  resetStub();
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe('rateBook', () => {
  it('saves the stars on the book', async () => {
    expect(await rateBook(7, 4)).toBeNull();
    expect(callsOf('from')).toEqual([['books']]);
    expect(callsOf('update')).toEqual([[{ rating: 4 }]]);
    expect(callsOf('eq')).toEqual([['id', 7]]);
  });

  it('takes the rating away with null', async () => {
    expect(await rateBook(7, null)).toBeNull();
    expect(callsOf('update')).toEqual([[{ rating: null }]]);
  });

  it('says so when the rating can’t be saved', async () => {
    fail();

    expect(await rateBook(7, 2)).toBe(m.book_rate_failed());
  });
});
