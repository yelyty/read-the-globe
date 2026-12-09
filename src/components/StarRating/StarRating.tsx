import type { Rating } from '../../types';
import * as styles from './StarRating.css';
import Star from './Star';
import { STARS } from './stars';

type StarRatingProps = {
  /** the stars given; null when there's no rating yet */
  value: Rating | null;
  /** names the group for screen readers, for example "Your rating of Beloved" */
  label: string;
  /** a save is on its way, so the stars wait */
  disabled?: boolean;
  /** gets the new rating, or null when the reader presses the star of the rating they gave */
  onChange: (rating: Rating | null) => void;
};

/**
 * Shows a rating of one to five stars that the reader can change.
 * Pressing a star gives that many stars. Pressing the star of the current rating takes the rating away.
 */
const StarRating = ({ value, label, disabled, onChange }: StarRatingProps) => {
  const handlePick = (stars: Rating) =>
    onChange(stars === value ? null : stars);

  return (
    <div role="group" aria-label={label} className={styles.stars}>
      {STARS.map((stars) => (
        <Star
          key={stars}
          stars={stars}
          lit={value !== null && stars <= value}
          pressed={stars === value}
          disabled={disabled}
          onPick={handlePick}
        />
      ))}
    </div>
  );
};

export default StarRating;
