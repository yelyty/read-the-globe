import type { RefObject } from 'react';

import type { NextRead } from '../../../../types';
import { m } from '../../../../paraglide/messages.js';
import Dialog from '../../../../components/Dialog/Dialog';
import * as styles from '../../ShelfPage.css';
import NextForm from './NextForm';
import type { useNextReadForm } from './useNextReadForm';

type NextEditDialogProps = {
  /** the item being edited */
  item: NextRead;
  form: ReturnType<typeof useNextReadForm>;
  titleRef: RefObject<HTMLInputElement | null>;
  prefix: string;
};

/**
 * Shows the Next to read edit form in a sheet, as Log a book edits a book: its title, author and countries.
 * ×, Esc and Cancel close it, and Esc asks first if something was changed.
 */
const NextEditDialog = ({
  item,
  form,
  titleRef,
  prefix,
}: NextEditDialogProps) => (
  <Dialog
    open
    onClose={form.cancelEdit}
    variant="sheet"
    title={m.log_editing()}
    sub={<p className={styles.nextEditing}>{item.title}</p>}
    initialFocus={`${prefix}-title`}
    dirty={form.dirty}
    backdropClose={false}
  >
    <NextForm form={form} titleRef={titleRef} prefix={prefix} />
  </Dialog>
);

export default NextEditDialog;
