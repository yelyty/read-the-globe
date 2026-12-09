import { useRef, useState, type RefObject } from 'react';
import {
  FunnelSimpleIcon,
  MagnifyingGlassIcon,
  XIcon,
} from '@phosphor-icons/react';

import type { Goal } from '../../../../types';
import {
  CONTINENT_NAMES,
  continentName,
  type Continent,
} from '../../../../utils/continents';
import { m } from '../../../../paraglide/messages.js';
import Select from '../../../../components/Select/Select';
import Button from '../../../../components/Button/Button';
import { goalName } from '../../../goals/utils/catalogue';
import * as styles from '../../ShelfPage.css';
import type { Mark } from '../../utils/shelfQuery';
import type { ShelfFilterState } from './useShelfFilters';
import FilterChip from './FilterChip';

const CONTINENTS = (Object.keys(CONTINENT_NAMES) as Continent[]).filter(
  (continent) => continent !== 'AN'
);

type ShelfToolbarProps = {
  filters: ShelfFilterState;
  searchRef: RefObject<HTMLInputElement | null>;
  /** the years with books, newest first */
  years: string[];
  goals: Goal[];
  /** the country page's code, if the shelf is showing one */
  country?: string;
  /** a place from the reader's own books to suggest in the search, if any */
  hint: string | null;
};

/**
 * Shows the search, the Filters button with the filters folded behind it, and Clear.
 * Folded, each filter that's set shows beside the button as a chip that removes it.
 */
const ShelfToolbar = ({
  filters,
  searchRef,
  years,
  goals,
  country,
  hint,
}: ShelfToolbarProps) => {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filtersButtonRef = useRef<HTMLButtonElement>(null);

  const handleFiltersToggle = () => setFiltersOpen((wasOpen) => !wasOpen);

  // a real place from the shelf shows that places can be searched, not only titles
  const placeholder = hint
    ? m.shelf_search_try({ place: hint })
    : m.shelf_search_placeholder();

  const filtersLabel = filters.activeCount
    ? m.shelf_filters_count({ count: filters.activeCount })
    : m.shelf_filters();

  // open, Clear ends the row of filters; folded, it sits beside the Filters button
  const clear = filters.canClear && (
    <Button type="button" variant="link" underline onClick={filters.clear}>
      <XIcon aria-hidden="true" />
      {m.shelf_clear()}
    </Button>
  );

  /* ---------- lists: each filter's menu starts with "all" ---------- */
  const continentOptions = [
    { value: '' as const, label: m.shelf_all_continents() },
    ...CONTINENTS.map((continentCode) => ({
      value: continentCode,
      label: continentName(continentCode),
    })),
  ];

  const markOptions: { value: Mark; label: string }[] = [
    { value: '', label: m.shelf_mark_any() },
    { value: 'set', label: m.shelf_mark_set() },
    { value: 'author', label: m.shelf_mark_author() },
  ];

  const yearOptions = [
    { value: '', label: m.shelf_all_years() },
    ...years.map((optionYear) => ({ value: optionYear, label: optionYear })),
  ];

  const goalOptions = [
    { value: '', label: m.shelf_all_goals() },
    ...goals.map((option) => ({
      value: String(option.id),
      label: goalName(option.name),
    })),
  ];

  // a removed chip takes the focus with it, so it goes back to the Filters button
  const handleChipRemoved = () => filtersButtonRef.current?.focus();

  const goal = goals.find((option) => String(option.id) === filters.goalId);

  // folded, each filter that's set shows by name, so nothing narrows the list out of sight
  const chips = [
    filters.continent && {
      key: 'continent',
      label: continentName(filters.continent),
      unset: () => filters.changeContinent(''),
    },
    filters.mark && {
      key: 'mark',
      label:
        markOptions.find((option) => option.value === filters.mark)?.label ??
        '',
      unset: () => filters.changeMark(''),
    },
    filters.year && {
      key: 'year',
      label: filters.year,
      unset: () => filters.changeYear(''),
    },
    goal && {
      key: 'goal',
      label: goalName(goal.name),
      unset: () => filters.changeGoal(''),
    },
  ].filter((chip) => !!chip);

  const shownChips = filtersOpen ? [] : chips;

  return (
    <div className={styles.toolbar} role="search">
      <div className={styles.search}>
        <MagnifyingGlassIcon aria-hidden="true" />
        <input
          ref={searchRef}
          type="search"
          value={filters.query}
          onChange={filters.changeQuery}
          placeholder={placeholder}
          aria-label={m.shelf_search_label()}
          autoComplete="off"
        />
      </div>
      <button
        ref={filtersButtonRef}
        type="button"
        className={styles.filterBtn}
        data-active={filters.activeCount > 0 || undefined}
        aria-expanded={filtersOpen}
        aria-controls="shelf-filters"
        onClick={handleFiltersToggle}
      >
        <FunnelSimpleIcon aria-hidden="true" />
        {filtersLabel}
      </button>
      {shownChips.map((chip) => (
        <FilterChip
          key={chip.key}
          label={chip.label}
          unset={chip.unset}
          onRemoved={handleChipRemoved}
        />
      ))}
      {!filtersOpen && clear}
      <div
        className={styles.filters}
        id="shelf-filters"
        role="group"
        aria-label={m.shelf_filter_group()}
        data-open={filtersOpen}
      >
        <Select<Continent | ''>
          variant="pill"
          className={filters.continent ? styles.activeFilter : undefined}
          value={filters.continent}
          label={m.shelf_filter_continent()}
          onChange={filters.changeContinent}
          options={continentOptions}
        />
        {/* set in / author from only means something once a place is chosen */}
        {(country || filters.continent) && (
          <Select<Mark>
            variant="pill"
            className={filters.mark ? styles.activeFilter : undefined}
            value={filters.mark}
            label={m.shelf_mark_label()}
            onChange={filters.changeMark}
            options={markOptions}
          />
        )}
        {years.length > 1 && (
          <Select
            variant="pill"
            className={filters.year ? styles.activeFilter : undefined}
            value={filters.year}
            label={m.shelf_filter_year()}
            onChange={filters.changeYear}
            options={yearOptions}
          />
        )}
        {goals.length > 0 && (
          <Select
            variant="pill"
            className={filters.goalId ? styles.activeFilter : undefined}
            value={filters.goalId}
            label={m.shelf_filter_goal()}
            onChange={filters.changeGoal}
            options={goalOptions}
          />
        )}
        {filtersOpen && clear}
      </div>
    </div>
  );
};

export default ShelfToolbar;
