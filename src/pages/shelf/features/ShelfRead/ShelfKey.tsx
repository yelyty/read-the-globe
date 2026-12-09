import { m } from '../../../../paraglide/messages.js';
import MarkDot from '../../../../components/MarkDot/MarkDot';
import * as styles from '../../ShelfPage.css';

type ShelfKeyProps = {
  /** a book in the list is set in an imagined world, so its dashed ring needs a word too */
  imagined: boolean;
};

/**
 * Shows what the marks beside the books mean, in the same words as the map's key on Home.
 */
const ShelfKey = ({ imagined }: ShelfKeyProps) => (
  <ul className={styles.key} aria-label={m.map_key()}>
    <li>
      <MarkDot kind="set" />
      {m.map_key_set()}
    </li>
    <li>
      <MarkDot kind="author" />
      {m.map_key_author()}
    </li>
    {imagined && (
      <li>
        <MarkDot kind="imagined" />
        {m.shelf_key_imagined()}
      </li>
    )}
  </ul>
);

export default ShelfKey;
