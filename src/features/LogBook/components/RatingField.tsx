import type { Rating } from '../../../types';
import { m } from '../../../paraglide/messages.js';
import * as fieldStyles from '../../../components/Field/Field.css';
import Hint from '../../../components/Hint/Hint';
import StarRating from '../../../components/StarRating/StarRating';
import * as styles from '../LogBook.css';

type RatingFieldProps = {
  /** the stars picked; null for none */
  value: Rating | null;
  onChange: (rating: Rating | null) => void;
};

/**
 * Shows the Your rating field: one to five stars. It's optional, and pressing the picked star again clears it.
 */
const RatingField = ({ value, onChange }: RatingFieldProps) => (
  <fieldset className={styles.set} aria-describedby="f-rating-hint">
    <legend className={fieldStyles.fieldLabel}>{m.log_rating()}</legend>
    <Hint id="f-rating-hint">{m.log_rating_hint()}</Hint>
    <StarRating value={value} label={m.log_rating()} onChange={onChange} />
  </fieldset>
);

export default RatingField;
