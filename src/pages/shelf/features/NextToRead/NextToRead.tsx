import { useRef } from 'react';
import { BookmarkSimpleIcon } from '@phosphor-icons/react';

import type { Goal, NextRead } from '../../../../types';
import type { Marks } from '../../../../utils/atlasMarks';
import { m } from '../../../../paraglide/messages.js';
import { useCountries } from '../../../../hooks/useCountries';
import Suggest from '../../../../components/Suggest/Suggest';
import Field from '../../../../components/Field/Field';
import Button from '../../../../components/Button/Button';
import EmptyState from '../../../../components/EmptyState/EmptyState';
import NextReadSticker from '../../../../components/Sticker/NextReadSticker';
import StatusLine from '../../../../components/StatusLine/StatusLine';
import * as styles from '../../ShelfPage.css';
import NextItem from './NextItem';
import { useNextReadActions } from './useNextReadActions';
import { useNextReadForm } from './useNextReadForm';

type NextToReadProps = {
  items: NextRead[];
  setItems: (update: (items: NextRead[]) => NextRead[]) => void;
  failed: boolean;
  names: Record<string, string>;
  marks: Marks;
  goals: Goal[];
};

const COUNTRY_MAX = 60;

/**
 * Shows the Next to read tab: the form to add or edit a book, and the list of books to read next, in the
 * reader's order.
 */
const NextToRead = ({
  items,
  setItems,
  failed,
  names,
  marks,
  goals,
}: NextToReadProps) => {
  const countries = useCountries();
  const titleRef = useRef<HTMLInputElement>(null);
  const actions = useNextReadActions({ items, setItems, titleRef });

  const {
    title,
    author,
    authorCountry,
    setCountry,
    editing,
    countryNames,
    error,
    errorAt,
    said,
    saving,
    submit,
    startEdit,
    cancelEdit,
    handleTitleChange,
    handleAuthorChange,
    handleAuthorCountryValue,
    handleSetCountryValue,
  } = useNextReadForm({ items, names, titleRef, actions });

  const authorCountryControl = (
    <Suggest
      options={countryNames}
      maxLength={COUNTRY_MAX}
      placeholder={m.next_placeholder_country()}
      autoComplete="off"
      value={authorCountry}
      onValue={handleAuthorCountryValue}
    />
  );

  const setCountryControl = (
    <Suggest
      options={countryNames}
      maxLength={COUNTRY_MAX}
      placeholder={m.next_placeholder_set_country()}
      autoComplete="off"
      value={setCountry}
      onValue={handleSetCountryValue}
    />
  );

  const saveLabel = editing ? m.next_save_changes() : m.next_save();

  return (
    <div>
      <form
        className={styles.nextForm}
        onSubmit={submit}
        noValidate
        data-editing={editing ? true : undefined}
      >
        {editing && (
          <p className={`${styles.nextWide} ${styles.nextEditing}`}>
            {m.next_editing({ title: editing.title })}
          </p>
        )}
        <Field
          ref={titleRef}
          id="n-title"
          required
          compact
          label={m.next_label_title()}
          maxLength={200}
          placeholder={m.next_placeholder_title()}
          value={title}
          error={errorAt('n-title')}
          onChange={handleTitleChange}
        />
        <Field
          id="n-author"
          compact
          label={m.next_label_author()}
          maxLength={120}
          placeholder={m.next_placeholder_author()}
          value={author}
          onChange={handleAuthorChange}
        />
        <Field
          id="n-author-country"
          compact
          label={m.next_label_author_country()}
          error={errorAt('n-author-country')}
          control={authorCountryControl}
        />
        <Field
          id="n-set-country"
          compact
          label={m.next_label_set_country()}
          error={errorAt('n-set-country')}
          control={setCountryControl}
        />
        {error && !error.at && (
          <p className={`${styles.nextWide} ${styles.error}`} role="alert">
            {error.text}
          </p>
        )}
        <div className={`${styles.nextWide} ${styles.formRow}`}>
          <Button
            type="submit"
            variant="primary"
            disabled={saving}
            aria-busy={saving || undefined}
          >
            <BookmarkSimpleIcon aria-hidden="true" />
            {saving ? m.log_saving() : saveLabel}
          </Button>
          {editing && (
            <Button type="button" variant="text" onClick={cancelEdit}>
              {m.common_cancel()}
            </Button>
          )}
          <StatusLine>{said}</StatusLine>
        </div>
      </form>

      {failed && <p className={styles.emptyNote}>{m.next_load_failed()}</p>}
      {items.length > 0 ? (
        <ol className={styles.nextList}>
          {items.map((item, index) => (
            <NextItem
              key={item.id}
              item={item}
              first={index === 0}
              last={index === items.length - 1}
              editing={item.id === editing?.id}
              countries={countries}
              names={names}
              marks={marks}
              goals={goals}
              onEdit={startEdit}
              onMove={actions.move}
              onRemove={actions.remove}
            />
          ))}
        </ol>
      ) : (
        !failed && (
          <EmptyState
            className={styles.nextEmpty}
            art={<NextReadSticker />}
            text={m.next_empty()}
          />
        )
      )}
      <p className={styles.srOnly} role="status">
        {actions.moved}
      </p>
    </div>
  );
};

export default NextToRead;
