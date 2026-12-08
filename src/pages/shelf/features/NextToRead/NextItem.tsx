import {
  ArrowDownIcon,
  ArrowUpIcon,
  BookmarkSimpleIcon,
  PencilSimpleIcon,
  PushPinIcon,
  TrashIcon,
} from '@phosphor-icons/react';

import type { Goal, NextRead } from '../../../../types';
import type { Marks } from '../../../../utils/atlasMarks';
import { countryStamp, type Country } from '../../../../utils/countryStamps';
import { m } from '../../../../paraglide/messages.js';
import Button from '../../../../components/Button/Button';
import ButtonLink from '../../../../components/Button/ButtonLink';
import MarkDot from '../../../../components/MarkDot/MarkDot';
import { goalName } from '../../../goals/utils/catalogue';
import * as styles from '../../ShelfPage.css';
import GoalTag from './GoalTag';
import { moveButtonId, type Direction } from './nextOrder';
import { nextGains, stampCode } from './nextPlaces';

type NextItemProps = {
  item: NextRead;
  /** top of the list: it's up next, and can't move up */
  first: boolean;
  /** bottom of the list: it can't move down */
  last: boolean;
  /** the form is editing this item */
  editing: boolean;
  /** the world's countries, once loaded: its country's outline comes from here */
  countries: Map<string, Country> | undefined;
  names: Record<string, string>;
  marks: Marks;
  /** the reader's goals: it shows the ones this book would move along */
  goals: Goal[];
  onEdit: (item: NextRead) => void;
  onMove: (item: NextRead, direction: Direction) => void;
  onRemove: (item: NextRead) => void;
};

/**
 * Shows a book to read next: the country it would mark (still pale), the author's and the story's countries,
 * what it would count for, and Move up, Move down, Edit, Log it and Remove.
 */
const NextItem = ({
  item,
  first,
  last,
  editing,
  countries,
  names,
  marks,
  goals,
  onEdit,
  onMove,
  onRemove,
}: NextItemProps) => {
  const code = stampCode(item);
  const country = code ? countries?.get(code) : undefined;
  const stamp = country ? countryStamp(country) : null;
  const gains = nextGains(item, names, marks, goals);
  const placed = Boolean(item.authorCountry || item.setCountry);

  const upLabel = m.next_move_up_label({ title: item.title });
  const downLabel = m.next_move_down_label({ title: item.title });
  const editLabel = m.next_edit_label({ title: item.title });
  const logLabel = m.next_log_label({ title: item.title });
  const removeLabel = m.next_remove_label({ title: item.title });

  const handleMoveUp = () => onMove(item, 'up');
  const handleMoveDown = () => onMove(item, 'down');
  const handleEdit = () => onEdit(item);
  const handleRemove = () => onRemove(item);

  return (
    <li
      id={`next-${item.id}`}
      tabIndex={-1}
      className={styles.nextItem}
      data-editing={editing || undefined}
    >
      {/* the country it would mark, still pale: it isn't on the atlas until it's read */}
      <span className={styles.nextStamp} aria-hidden="true">
        {stamp ? (
          <svg viewBox={stamp.viewBox} focusable="false">
            <path
              className={styles.nextShape}
              d={stamp.d}
              data-mark={item.setCountry ? 'set' : 'author'}
            />
          </svg>
        ) : (
          <BookmarkSimpleIcon className={styles.nextMark} />
        )}
      </span>
      <div className={styles.nextBody}>
        {first && !last && (
          <span className={styles.upNext}>{m.next_up_next()}</span>
        )}
        <span className={styles.nextTitle}>{item.title}</span>
        {item.author && (
          <span className={styles.nextAuthor}>{item.author}</span>
        )}
        {placed && (
          <div className={styles.nextMeta}>
            {item.authorCountry && (
              <span>
                <MarkDot kind="author" />
                {m.next_author_from({
                  country: names[item.authorCountry] ?? '',
                })}
              </span>
            )}
            {item.setCountry && (
              <span>
                <MarkDot kind="set" />
                {m.next_set_in({ country: names[item.setCountry] ?? '' })}
              </span>
            )}
            {gains.fresh && (
              <span className={styles.fresh}>
                {m.next_new_ground({ country: gains.fresh })}
              </span>
            )}
            {gains.goals.map((goal) => (
              <GoalTag key={goal.id} name={goalName(goal.name)} />
            ))}
          </div>
        )}
      </div>
      <div className={styles.nextActs}>
        {!(first && last) && (
          <>
            <Button
              id={moveButtonId(item.id, 'up')}
              type="button"
              variant="icon"
              aria-label={upLabel}
              title={upLabel}
              disabled={first}
              onClick={handleMoveUp}
            >
              <ArrowUpIcon aria-hidden="true" />
            </Button>
            <Button
              id={moveButtonId(item.id, 'down')}
              type="button"
              variant="icon"
              aria-label={downLabel}
              title={downLabel}
              disabled={last}
              onClick={handleMoveDown}
            >
              <ArrowDownIcon aria-hidden="true" />
            </Button>
          </>
        )}
        <Button
          id={`next-${item.id}-edit`}
          type="button"
          variant="icon"
          aria-label={editLabel}
          title={editLabel}
          onClick={handleEdit}
        >
          <PencilSimpleIcon aria-hidden="true" />
        </Button>
        <ButtonLink
          variant="icon"
          to="."
          search={(prev) => ({ ...prev, log: true, next: item.id })}
          aria-label={logLabel}
          title={logLabel}
        >
          <PushPinIcon aria-hidden="true" />
        </ButtonLink>
        <Button
          type="button"
          variant="icon"
          aria-label={removeLabel}
          title={removeLabel}
          onClick={handleRemove}
        >
          <TrashIcon aria-hidden="true" />
        </Button>
      </div>
    </li>
  );
};

export default NextItem;
