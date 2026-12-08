import { createElement, useState, type RefObject } from 'react';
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
import { focusMoved, swapPlaces, type Direction } from './nextOrder';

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

  const add = async (draft: NextReadDraft) => {
    const saved = await addNextRead(draft);

    if (saved.problem === null) setItems((list) => [saved.data, ...list]);

    return saved;
  };

  const update = async (id: number, draft: NextReadDraft) => {
    const saved = await updateNextRead(id, draft);

    if (saved.problem === null)
      setItems((list) =>
        list.map((item) => (item.id === id ? saved.data : item))
      );

    return saved;
  };

  // one place up or down: the item swaps places with its neighbour
  const move = async (item: NextRead, direction: Direction) => {
    const swap = swapPlaces(items, item, direction);

    if (!swap) return;

    setMoved('');
    setItems(() => swap.list);
    focusMoved(item.id, swap.at, swap.list.length, direction);

    const problem = await placeNextReads(swap.places, item.title);

    if (problem) {
      // put the list back as it was
      setItems(() => items);
      status.show({ text: problem });

      return;
    }

    setMoved(
      m.next_moved({
        title: item.title,
        place: swap.at + 1,
        count: swap.list.length,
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

  return { add, update, move, moved, remove, showDuplicate };
};
