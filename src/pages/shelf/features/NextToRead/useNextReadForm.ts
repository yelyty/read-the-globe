import {
  useState,
  type ChangeEvent,
  type RefObject,
  type SubmitEvent,
} from 'react';

import type { NextRead } from '../../../../types';
import { canDiscard, useLeaveGuard } from '../../../../hooks/useUnsaved';
import { getLocale } from '../../../../paraglide/runtime.js';
import { m } from '../../../../paraglide/messages.js';
import type { useNextReadActions } from './useNextReadActions';

type NextReadForm = {
  items: NextRead[];
  names: Record<string, string>;
  titleRef: RefObject<HTMLInputElement | null>;
  actions: Pick<
    ReturnType<typeof useNextReadActions>,
    'add' | 'update' | 'showDuplicate'
  >;
};

type Typed = {
  title: string;
  author: string;
  authorCountry: string;
  setCountry: string;
};

const EMPTY: Typed = {
  title: '',
  author: '',
  authorCountry: '',
  setCountry: '',
};

/** The Next to read form: title, author, and the author's country and the story's, typed by name; checked,
    saved, and cleared for the next one. Edit fills it with an item, and saving changes that item in place.
    Leaving the page with unsaved typing asks first. */
export const useNextReadForm = ({
  items,
  names,
  titleRef,
  actions,
}: NextReadForm) => {
  const [typed, setTyped] = useState<Typed>(EMPTY);
  const [editingId, setEditingId] = useState<number>();
  // `at` names the field the error is about; without it the error is about the whole form
  const [error, setError] = useState<{ text: string; at?: string }>();
  const [said, setSaid] = useState('');
  const [saving, setSaving] = useState(false);

  // the item being edited; if it left the list meanwhile (logged, removed), the form adds instead
  const editing = items.find((item) => item.id === editingId);
  const name = (code: string | null) => (code ? (names[code] ?? '') : '');

  const base: Typed = editing
    ? {
        title: editing.title,
        author: editing.author ?? '',
        authorCountry: name(editing.authorCountry),
        setCountry: name(editing.setCountry),
      }
    : EMPTY;

  const dirty = JSON.stringify(typed) !== JSON.stringify(base);

  useLeaveGuard(dirty);

  const sorted = Object.entries(names).sort(([, left], [, right]) =>
    left.localeCompare(right, getLocale())
  );

  const countryNames = sorted.map(([, countryName]) => countryName);

  // the code of a country typed, matched by its name in any case
  const codeOf = (typedName: string) =>
    sorted.find(
      ([, countryName]) =>
        countryName.toLowerCase() === typedName.trim().toLowerCase()
    )?.[0];

  const authorCode = codeOf(typed.authorCountry);
  const setCode = codeOf(typed.setCountry);

  const reset = () => {
    setTyped(EMPTY);
    setEditingId(undefined);
    setError(undefined);
  };

  // a country typed that isn't on the list: say so under its field
  const unknownCountry = () => {
    const fields = [
      { id: 'n-author-country', value: typed.authorCountry, code: authorCode },
      { id: 'n-set-country', value: typed.setCountry, code: setCode },
    ];

    const wrong = fields.find((field) => field.value.trim() && !field.code);

    if (!wrong) return false;

    setError({
      text: m.next_err_country({ country: wrong.value.trim() }),
      at: wrong.id,
    });

    document.getElementById(wrong.id)?.focus();

    return true;
  };

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaid('');
    const trimmed = typed.title.trim();

    if (!trimmed) {
      setError({ text: m.next_err_title(), at: 'n-title' });
      titleRef.current?.focus();

      return;
    }

    if (unknownCountry()) return;

    const draft = {
      title: trimmed,
      author: typed.author.trim() || null,
      authorCountry: authorCode ?? null,
      setCountry: setCode ?? null,
    };

    const dup = items.find(
      (it) =>
        it.id !== editing?.id &&
        it.title.toLowerCase() === trimmed.toLowerCase() &&
        it.authorCountry === draft.authorCountry &&
        it.setCountry === draft.setCountry
    );

    if (dup) return actions.showDuplicate(dup);

    setSaving(true);

    const saved = editing
      ? await actions.update(editing.id, draft)
      : await actions.add(draft);

    setSaving(false);

    if (saved.problem !== null) {
      setError({ text: saved.problem });

      return;
    }

    reset();

    setSaid(
      editing
        ? m.next_updated({ title: saved.data.title })
        : m.next_saved({ title: saved.data.title })
    );

    titleRef.current?.focus();
  };

  // Edit on an item: the form takes its title, author and countries. Unsaved typing asks first.
  const startEdit = (item: NextRead) => {
    if (!canDiscard(dirty)) return;

    setTyped({
      title: item.title,
      author: item.author ?? '',
      authorCountry: name(item.authorCountry),
      setCountry: name(item.setCountry),
    });

    setEditingId(item.id);
    setError(undefined);
    setSaid('');
    titleRef.current?.scrollIntoView({ block: 'center' });
    titleRef.current?.focus({ preventScroll: true });
  };

  // Cancel: the form empties, and focus goes back to the item's row
  const cancelEdit = () => {
    const id = editingId;

    reset();
    setSaid('');
    document.getElementById(`next-${id}-edit`)?.focus();
  };

  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTyped((now) => ({ ...now, title: event.target.value }));
    setError(undefined);
  };

  const handleAuthorChange = (event: ChangeEvent<HTMLInputElement>) =>
    setTyped((now) => ({ ...now, author: event.target.value }));

  const handleAuthorCountryValue = (value: string) => {
    setTyped((now) => ({ ...now, authorCountry: value }));
    setError(undefined);
  };

  const handleSetCountryValue = (value: string) => {
    setTyped((now) => ({ ...now, setCountry: value }));
    setError(undefined);
  };

  // a field's own error, shown under it
  const errorAt = (at: string) => (error?.at === at ? error.text : undefined);

  return {
    ...typed,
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
  };
};
