import type { Rating } from '../../types';
import { m } from '../../paraglide/messages.js';
import * as styles from './StarRating.css';

type StarProps = {
  stars: Rating;
  /** the rating reaches this star, so it's filled */
  lit: boolean;
  /** this star is the rating itself: pressing it again takes the rating away */
  pressed: boolean;
  disabled?: boolean;
  onPick: (stars: Rating) => void;
};

/**
 * Shows one star of a rating as a button. Its label says how many stars pressing it gives.
 */
const Star = ({ stars, lit, pressed, disabled, onPick }: StarProps) => {
  const label = m.rating_stars({ count: stars });

  const handleClick = () => onPick(stars);

  return (
    <button
      type="button"
      className={styles.star}
      data-lit={lit || undefined}
      aria-pressed={pressed}
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={handleClick}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
      </svg>
    </button>
  );
};

export default Star;
