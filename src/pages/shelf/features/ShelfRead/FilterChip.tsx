import { XIcon } from '@phosphor-icons/react';

import { m } from '../../../../paraglide/messages.js';
import * as styles from '../../ShelfPage.css';

type FilterChipProps = {
  /** the filter's choice in words, for example Africa or 2025 */
  label: string;
  /** sets the filter back to "all" */
  unset: () => void;
  /** after the filter is gone, so the focus can move on from the chip that disappears */
  onRemoved: () => void;
};

/**
 * Shows a filter that's set while the filters are folded, so the reader sees what narrows the list. Pressing it removes that filter.
 */
const FilterChip = ({ label, unset, onRemoved }: FilterChipProps) => {
  const removeLabel = m.shelf_chip_remove({ filter: label });

  const handleClick = () => {
    unset();
    onRemoved();
  };

  return (
    <button
      type="button"
      className={styles.chip}
      aria-label={removeLabel}
      title={removeLabel}
      onClick={handleClick}
    >
      {label}
      <XIcon aria-hidden="true" />
    </button>
  );
};

export default FilterChip;
