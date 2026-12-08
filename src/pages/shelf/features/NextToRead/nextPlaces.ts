import type { Goal, NextRead } from '../../../../types';
import type { Marks } from '../../../../utils/atlasMarks';
import { getLocale } from '../../../../paraglide/runtime.js';
import { goalHas } from '../../../goals/utils/goalProgress';

/** the countries a next read would mark: the author's and the story's, each once */
export const nextCodes = (item: NextRead) => [
  ...new Set(
    [item.authorCountry, item.setCountry].filter((code) => code !== null)
  ),
];

/** the country its stamp shows: where the story is set, else where the author is from */
export const stampCode = (item: NextRead) =>
  item.setCountry ?? item.authorCountry;

/**
 * Reads what a next read would add once it's read.
 * @returns The names of its countries not yet on the atlas, as one phrase ("Chile and Japan"), or '' if none
 *   are new; and the goals it would move along.
 */
export const nextGains = (
  item: NextRead,
  names: Record<string, string>,
  marks: Marks,
  goals: Goal[]
) => {
  const codes = nextCodes(item);

  const fresh = codes
    .filter((code) => !marks[code])
    .map((code) => names[code] ?? '')
    .filter(Boolean);

  return {
    fresh: new Intl.ListFormat(getLocale(), { type: 'conjunction' }).format(
      fresh
    ),
    goals: goals.filter((goal) => codes.some((code) => goalHas(goal, code))),
  };
};
