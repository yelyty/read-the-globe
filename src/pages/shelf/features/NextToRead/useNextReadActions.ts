import { createElement, useRef, useState, type RefObject } from 'react';
import { BookmarkSimpleIcon } from '@phosphor-icons/react';

import type { NextRead } from '../../../../types';
import {
  addNextRead,
  placeNextReads,
  removeNextRead,
  updateNextRead,
  type NextReadDraft,
} from '../../../../api/nextReads/nextReads';
import { useStatus } from '../../../../hooks/useStatus';
import { useUndo } from '../../../../hooks/useUndo';
import { m } from '../../../../paraglide/messages.js';
import {
  endPosition,
  focusMoved,
  swapPlaces,
  toTop,
  type Direction,
} from './nextOrder';

// how long after a removal another Remove is taken for a double-click
const SETTLE_MS = 600;

type NextReadActions = {
  items: NextRead[];
  setItems: (update: (items: NextRead[]) => NextRead[]) => void;
  /** the form's title field: focus goes back to it after a removal */
  titleRef: RefObject<HTMLInputElement | null>;
};

/** Saving, changing, moving, removing and pointing out next reads. The list is this card's own: each change
    updates it in place, without reloading the Shelf. */
export const useNextReadActions = ({
  items,
  setItems,
  titleRef,
}: NextReadActions) => {
  const status = useStatus();
  const offerUndo = useUndo();
  // where the last moved item ended up, for screen readers
  const [moved, setMoved] = useState('');
  // the item just saved, lit up for a moment at the end of the list
  const [freshId, setFreshId] = useState<number>();
  // when the last item was removed, in milliseconds
  const removedAt = useRef(0);

  // a new item joins the end, so the order the reader set (and Up next) stays; its row lights up for a moment
  const add = async (draft: NextReadDraft) => {
    const saved = await addNextRead({ ...draft, position: endPosition(items) });

    if (saved.problem === null) {
      setItems((list) => [...list, saved.data]);
      setFreshId(saved.data.id);
    }

    return saved;
  };

  const update = async (id: number, draft: NextReadDraft) => {
    const saved = await updateNextRead(id, draft);

    if (saved.problem === null) {
      setItems((list) =>
        list.map((item) => (item.id === id ? saved.data : item))
      );

      // the edit dialog closes on save, so the word comes as a toast
      status.show({ text: m.next_updated({ title: saved.data.title }) });
    }

    return saved;
  };

  // one place up or down (the item swaps places with its neighbour), or straight to the top
  const move = async (item: NextRead, direction: Direction | 'top') => {
    const top = direction === 'top' ? toTop(items, item) : null;

    const swap =
      direction === 'top' ? null : swapPlaces(items, item, direction);

    const next = top ? { ...top, at: 0 } : swap;

    if (!next) return;

    setMoved('');
    setItems(() => next.list);

    focusMoved(
      item.id,
      next.at,
      next.list.length,
      direction === 'top' ? 'up' : direction
    );

    const problem = await placeNextReads(next.places, item.title);

    if (problem) {
      // put the list back as it was
      setItems(() => items);
      status.show({ text: problem });

      return;
    }

    setMoved(
      m.next_moved({
        title: item.title,
        place: next.at + 1,
        count: next.list.length,
      })
    );
  };

  // already on the list: say so, with a button to its row
  const showDuplicate = (dup: NextRead) =>
    status.show({
      text: m.next_dup({ title: dup.title }),
      action: {
        label: m.next_see_it(),
        icon: createElement(BookmarkSimpleIcon, { 'aria-hidden': true }),
        run: () => {
          const row = document.getElementById(`next-${dup.id}`);

          row?.scrollIntoView({ block: 'center' });
          row?.focus({ preventScroll: true });
        },
      },
    });

  const remove = async (item: NextRead) => {
    // the next row's Remove slides under the pointer: a quick second press is a double-click, not a choice
    if (Date.now() - removedAt.current < SETTLE_MS) return;

    removedAt.current = Date.now();

    const problem = await removeNextRead(item);

    if (problem) {
      status.show({ text: problem });

      return;
    }

    const at = items.indexOf(item);

    setItems((list) => list.filter((it) => it.id !== item.id));

    // Undo puts the item back where it was
    offerUndo({
      said: m.next_removed({ title: item.title }),
      undo: async () => {
        const back = await addNextRead(item);

        if (back.problem !== null) return back.problem;

        setItems((list) => [
          ...list.slice(0, at),
          back.data,
          ...list.slice(at),
        ]);

        return null;
      },
      refresh: false,
    });

    titleRef.current?.focus();
  };

  return { add, update, move, moved, freshId, remove, showDuplicate };
};
