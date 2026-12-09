import { m } from '../../../../paraglide/messages.js';
import Select from '../../../../components/Select/Select';
import type { Sort } from '../../utils/shelfQuery';

type ShelfSortProps = {
  sort: Sort;
  onChange: (next: Sort) => void;
  className?: string;
};

/**
 * Shows the order of the books as small words just above the list, on the right.
 */
const ShelfSort = ({ sort, onChange, className }: ShelfSortProps) => {
  const sortOptions: { value: Sort; label: string }[] = [
    { value: 'new', label: m.shelf_sort_new() },
    { value: 'title', label: m.shelf_sort_title() },
    { value: 'country', label: m.shelf_sort_country() },
  ];

  return (
    <Select<Sort>
      variant="quiet"
      className={className}
      value={sort}
      label={m.shelf_sort_label()}
      onChange={onChange}
      options={sortOptions}
    />
  );
};

export default ShelfSort;
