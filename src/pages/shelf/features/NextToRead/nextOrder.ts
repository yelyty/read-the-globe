import type { NextRead } from '../../../../types';

export type Direction = 'up' | 'down';

/**
 * Moves an item one place up or down the list, by swapping its position with its neighbour's.
 * If the two have the same position, the item goes halfway between the neighbour and the one past it.
 * @returns The list in its new order, the item's new index, and the positions to save; or null at the list's edge.
 */
export const swapPlaces = (
  items: NextRead[],
  item: NextRead,
  direction: Direction
) => {
  const step = direction === 'up' ? -1 : 1;
  const from = items.findIndex((it) => it.id === item.id);
  const at = from + step;
  const other = items[at];

  if (from < 0 || !other) return null;

  const beyond = items[at + step]?.position ?? other.position + step;

  const movedTo =
    other.position === item.position
      ? (other.position + beyond) / 2
      : other.position;

  const otherTo = item.position;
  const list = [...items];

  list[at] = { ...item, position: movedTo };
  list[from] = { ...other, position: otherTo };

  return {
    list,
    at,
    places: [
      { id: item.id, position: movedTo },
      { id: other.id, position: otherTo },
    ],
  };
};

/** the id of an item's Move up or Move down button */
export const moveButtonId = (id: number, direction: Direction) =>
  `next-${id}-${direction}`;

/**
 * Keeps focus on the moved item's button, so the reader can press it again.
 * At the list's edge that button is off, so focus goes to the other one.
 */
export const focusMoved = (
  id: number,
  at: number,
  count: number,
  direction: Direction
) => {
  const atEdge = direction === 'up' ? at === 0 : at === count - 1;
  const opposite = direction === 'up' ? 'down' : 'up';

  requestAnimationFrame(() =>
    document
      .getElementById(moveButtonId(id, atEdge ? opposite : direction))
      ?.focus()
  );
};
