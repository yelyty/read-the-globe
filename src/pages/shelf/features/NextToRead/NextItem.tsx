import {
  ArrowDownIcon,
  ArrowLineUpIcon,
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
  /** its place in the list, from 0 */
  index: number;
  /** how many items the list has */
  count: number;
  /** just saved: lit up for a moment */
  fresh: boolean;
  /** the world's countries, once loaded: its country's outline comes from here */
  countries: Map<string, Country> | undefined;
  names: Record<string, string>;
  marks: Marks;
  /** the reader's goals: it shows the ones this book would move along */
  goals: Goal[];
  onEdit: (item: NextRead) => void;
  onMove: (item: NextRead, direction: Direction | 'top') => void;
  onRemove: (item: NextRead) => void;
};

// from the third place down, Move to top saves more than one click
const TOP_FROM = 2;

/**
 * Shows a book to read next: the country it would mark (still pale), the author's and the story's countries,
 * what it would count for, Log it, and quieter Edit, Remove and moves.
 */
const NextItem = ({
  item,
  index,
  count,
  fresh,
  countries,
  names,
  marks,
  goals,
  onEdit,
  onMove,
  onRemove,
}: NextItemProps) => {
  const first = index === 0;
  const last = index === count - 1;
  const code = stampCode(item);
  const country = code ? countries?.get(code) : undefined;
  const stamp = country ? countryStamp(country) : null;
  const gains = nextGains(item, names, marks, goals);
  const placed = Boolean(item.authorCountry || item.setCountry);

  // a move that can't happen keeps its space, so the buttons line up row to row, but can't be seen or reached
  const canTop = index >= TOP_FROM;

  const hiddenMove = (hidden: boolean) =>
    hidden ? `${styles.nextMove} ${styles.nextHidden}` : styles.nextMove;

  const topLabel = m.next_move_top_label({ title: item.title });
  const upLabel = m.next_move_up_label({ title: item.title });
  const downLabel = m.next_move_down_label({ title: item.title });
  const editLabel = m.next_edit_label({ title: item.title });
  const logLabel = m.next_log_label({ title: item.title });
  const removeLabel = m.next_remove_label({ title: item.title });

  const handleMoveTop = () => onMove(item, 'top');
  const handleMoveUp = () => onMove(item, 'up');
  const handleMoveDown = () => onMove(item, 'down');
  const handleEdit = () => onEdit(item);
  const handleRemove = () => onRemove(item);

  const stampView = (
    // the country it would mark, still pale: it isn't on the atlas until it's read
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
  );

  return (
    <li
      id={`next-${item.id}`}
      tabIndex={-1}
      className={styles.nextItem}
      data-fresh={fresh || undefined}
    >
      {stampView}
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
        {count > 1 && (
          <div className={styles.nextMoves}>
            <Button
              type="button"
              variant="icon"
              className={hiddenMove(!canTop)}
              aria-label={topLabel}
              title={topLabel}
              disabled={!canTop}
              onClick={handleMoveTop}
            >
              <ArrowLineUpIcon aria-hidden="true" />
            </Button>
            <Button
              id={moveButtonId(item.id, 'up')}
              type="button"
              variant="icon"
              className={hiddenMove(first)}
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
              className={hiddenMove(last)}
              aria-label={downLabel}
              title={downLabel}
              disabled={last}
              onClick={handleMoveDown}
            >
              <ArrowDownIcon aria-hidden="true" />
            </Button>
          </div>
        )}
        <ButtonLink
          variant="secondary"
          className={styles.nextLog}
          to="."
          search={(prev) => ({ ...prev, log: true, next: item.id })}
          aria-label={logLabel}
        >
          <PushPinIcon aria-hidden="true" />
          {m.next_log_it()}
        </ButtonLink>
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
