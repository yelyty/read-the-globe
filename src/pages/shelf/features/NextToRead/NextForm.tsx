import { useState, type RefObject } from 'react';
import { BookmarkSimpleIcon, PlusIcon } from '@phosphor-icons/react';

import { m } from '../../../../paraglide/messages.js';
import Suggest from '../../../../components/Suggest/Suggest';
import Field from '../../../../components/Field/Field';
import Button from '../../../../components/Button/Button';
import StatusLine from '../../../../components/StatusLine/StatusLine';
import * as styles from '../../ShelfPage.css';
import type { useNextReadForm } from './useNextReadForm';

type NextFormProps = {
  form: ReturnType<typeof useNextReadForm>;
  titleRef: RefObject<HTMLInputElement | null>;
  /** starts the ids of its fields: the add form and the edit dialog are on the page together */
  prefix: string;
};

const COUNTRY_MAX = 60;
const TITLE_MAX = 200;
const AUTHOR_MAX = 120;

/**
 * Shows the Next to read form: a title and Save, with the author and the two countries a click away.
 * Above the list it adds a book; in the edit dialog it changes one, with all its details in view.
 */
const NextForm = ({ form, titleRef, prefix }: NextFormProps) => {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const { editing } = form;

  // the details stay in view once anything is in them, and always for an edit
  const showDetails =
    detailsOpen ||
    Boolean(editing) ||
    Boolean(form.author || form.authorCountry || form.setCountry);

  const authorCountryControl = (
    <Suggest
      options={form.countryNames}
      maxLength={COUNTRY_MAX}
      placeholder={m.next_placeholder_country()}
      autoComplete="off"
      value={form.authorCountry}
      onValue={form.handleAuthorCountryValue}
    />
  );

  const setCountryControl = (
    <Suggest
      options={form.countryNames}
      maxLength={COUNTRY_MAX}
      placeholder={m.next_placeholder_set_country()}
      autoComplete="off"
      value={form.setCountry}
      onValue={form.handleSetCountryValue}
    />
  );

  const saveLabel = editing ? m.next_save_changes() : m.next_save();

  const handleDetailsOpen = () => {
    setDetailsOpen(true);

    requestAnimationFrame(() =>
      document.getElementById(`${prefix}-author`)?.focus()
    );
  };

  return (
    <form
      className={styles.nextForm}
      onSubmit={form.submit}
      noValidate
      data-editing={editing ? true : undefined}
    >
      <Field
        ref={titleRef}
        id={`${prefix}-title`}
        compact
        aria-required="true"
        className={styles.nextWide}
        label={m.next_label_title()}
        maxLength={TITLE_MAX}
        placeholder={m.next_placeholder_title()}
        value={form.title}
        error={form.errorAt(`${prefix}-title`)}
        onChange={form.handleTitleChange}
      />
      {showDetails && (
        <>
          <Field
            id={`${prefix}-author`}
            compact
            className={styles.nextWide}
            label={m.next_label_author()}
            maxLength={AUTHOR_MAX}
            placeholder={m.next_placeholder_author()}
            value={form.author}
            onChange={form.handleAuthorChange}
          />
          <Field
            id={`${prefix}-author-country`}
            compact
            label={m.next_label_author_country()}
            error={form.errorAt(`${prefix}-author-country`)}
            control={authorCountryControl}
          />
          <Field
            id={`${prefix}-set-country`}
            compact
            label={m.next_label_set_country()}
            error={form.errorAt(`${prefix}-set-country`)}
            control={setCountryControl}
          />
        </>
      )}
      {form.error && !form.error.at && (
        <p className={`${styles.nextWide} ${styles.error}`} role="alert">
          {form.error.text}
        </p>
      )}
      <div className={`${styles.nextWide} ${styles.formRow}`}>
        {/* in the edit dialog, as in Log a book: Cancel, then Save changes, at the right */}
        {editing && (
          <Button type="button" variant="link" onClick={form.cancelEdit}>
            {m.common_cancel()}
          </Button>
        )}
        <Button
          type="submit"
          variant="primary"
          disabled={form.saving}
          aria-busy={form.saving || undefined}
        >
          <BookmarkSimpleIcon aria-hidden="true" />
          {form.saving ? m.log_saving() : saveLabel}
        </Button>
        {!showDetails && (
          <Button type="button" variant="link" onClick={handleDetailsOpen}>
            <PlusIcon aria-hidden="true" />
            {m.next_add_details()}
          </Button>
        )}
        {/* an edit says it saved in a toast, as its dialog closes */}
        {!editing && <StatusLine>{form.said}</StatusLine>}
      </div>
    </form>
  );
};

export default NextForm;
