import { PushPinIcon } from '@phosphor-icons/react';

import { continentName, type Continent } from '../../../../utils/continents';
import { m } from '../../../../paraglide/messages.js';
import ButtonLink from '../../../../components/Button/ButtonLink';
import * as styles from '../../ShelfPage.css';

type ContinentGapProps = {
  continent: Continent;
};

/**
 * Shows a continent with no books yet as a blank part of the atlas, with a way to log the first book from there.
 */
const ContinentGap = ({ continent }: ContinentGapProps) => (
  <div className={styles.emptyNote}>
    <p>{m.shelf_continent_gap({ continent: continentName(continent) })}</p>
    <ButtonLink
      variant="link"
      underline
      to="."
      search={(prev) => ({ ...prev, log: true, continent })}
    >
      <PushPinIcon aria-hidden="true" />
      {m.log_a_book()}
    </ButtonLink>
  </div>
);

export default ContinentGap;
