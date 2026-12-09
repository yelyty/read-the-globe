import { useRef } from 'react';

import type { Goal, NextRead } from '../../../../types';
import type { Marks } from '../../../../utils/atlasMarks';
import { m } from '../../../../paraglide/messages.js';
import { useCountries } from '../../../../hooks/useCountries';
import EmptyState from '../../../../components/EmptyState/EmptyState';
import NextReadSticker from '../../../../components/Sticker/NextReadSticker';
import * as styles from '../../ShelfPage.css';
import NextEditDialog from './NextEditDialog';
import NextForm from './NextForm';
import NextItem from './NextItem';
import { useNextReadActions } from './useNextReadActions';
import { useNextReadForm } from './useNextReadForm';

type NextToReadProps = {
  items: NextRead[];
  setItems: (update: (items: NextRead[]) => NextRead[]) => void;
  failed: boolean;
  names: Record<string, string>;
  marks: Marks;
  goals: Goal[];
};

// the add form's fields and the edit dialog's are on the page together, so their ids start apart
const ADD = 'n';
const EDIT = 'ne';

/**
 * Shows the Next to read tab: the form to add a book, and the list of books to read next, in the reader's
 * order. Edit opens the item in a dialog, as Log a book does.
 */
const NextToRead = ({
  items,
  setItems,
  failed,
  names,
  marks,
  goals,
}: NextToReadProps) => {
  const countries = useCountries();
  const addRef = useRef<HTMLInputElement>(null);
  const editRef = useRef<HTMLInputElement>(null);
  const actions = useNextReadActions({ items, setItems, titleRef: addRef });

  const addForm = useNextReadForm({
    items,
    names,
    titleRef: addRef,
    actions,
    prefix: ADD,
  });

  const editForm = useNextReadForm({
    items,
    names,
    titleRef: editRef,
    actions,
    prefix: EDIT,
  });

  return (
    <div>
      <NextForm form={addForm} titleRef={addRef} prefix={ADD} />

      {failed && <p className={styles.emptyNote}>{m.next_load_failed()}</p>}
      {items.length > 0 ? (
        <ol className={styles.nextList}>
          {items.map((item, index) => (
            <NextItem
              key={item.id}
              item={item}
              index={index}
              count={items.length}
              fresh={item.id === actions.freshId}
              countries={countries}
              names={names}
              marks={marks}
              goals={goals}
              onEdit={editForm.startEdit}
              onMove={actions.move}
              onRemove={actions.remove}
            />
          ))}
        </ol>
      ) : (
        !failed && (
          <EmptyState
            className={styles.nextEmpty}
            art={<NextReadSticker />}
            text={m.next_empty()}
          />
        )
      )}
      {editForm.editing && (
        <NextEditDialog
          item={editForm.editing}
          form={editForm}
          titleRef={editRef}
          prefix={EDIT}
        />
      )}
      <p className={styles.srOnly} role="status">
        {actions.moved}
      </p>
    </div>
  );
};

export default NextToRead;
