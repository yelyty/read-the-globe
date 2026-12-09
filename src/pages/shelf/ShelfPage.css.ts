import { globalStyle, keyframes, style } from '@vanilla-extract/css';

import { fontSize, space, vars } from '../../styles/theme.css';
import {
  band,
  bareButton,
  buttonSize,
  coarse,
  easeOut,
  fill,
  focusRing,
  forcedColors,
  hover,
  phone,
  reducedMotion,
} from '../../styles/global.css';

export { srOnly } from '../../styles/global.css';

export const tabs = style({
  display: 'flex',
  gap: space.sp2,
  marginBottom: space.sp5,
  borderBottom: `1px solid ${vars.color.border}`,
});

export const tab = style({
  display: 'inline-flex',
  gap: space.sp2,
  alignItems: 'baseline',
  padding: `${space.sp2} ${space.sp5}`,
  border: '1px solid transparent',
  borderBottom: 0,
  borderRadius: `${vars.radius.lg} ${vars.radius.lg} 0 0`,
  background: fill,
  color: vars.color.textSecondary,
  fontFamily: vars.font.sans,
  fontSize: fontSize.action,
  fontWeight: 500,
  cursor: 'pointer',
  ':focus-visible': {
    ...focusRing,
    borderRadius: `${vars.radius.lg} ${vars.radius.lg} 0 0`,
  },
  selectors: {
    // it reaches 1px over the rule, so the open folder has no bottom edge
    '&[aria-selected="true"]': {
      marginBottom: -1,
      paddingBottom: space.sp2,
      borderColor: vars.color.border,
      background: vars.color.background,
      color: vars.color.text,
    },
  },
  '@media': {
    [hover]: { selectors: { '&:hover': { color: vars.color.text } } },
    [coarse]: { minHeight: 44 },
  },
});
export const tabN = style({
  color: vars.color.textSecondary,
  fontSize: fontSize.meta,
  fontWeight: 400,
  fontVariantNumeric: 'lining-nums tabular-nums',
});

// the tools; the clearest gap on the page then parts them from what they act on
export const toolbar = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: space.sp3,
  alignItems: 'center',
  marginBottom: space.sp6,
});
export const search = style({ position: 'relative', flex: '1 1 260px' });

globalStyle(`${search} svg`, {
  position: 'absolute',
  top: '50%',
  left: 16,
  width: 16,
  height: 16,
  color: vars.color.textMuted,
  transform: 'translateY(-50%)',
  pointerEvents: 'none',
});

globalStyle(`${search} input`, {
  width: '100%',
  minHeight: 40,
  padding: `${space.sp2} ${space.sp4} ${space.sp2} ${space.sp7}`,
  border: `1.5px solid ${vars.color.fieldLine}`,
  borderRadius: vars.radius.pill,
  background: vars.color.field,
  color: vars.color.text,
  fontFamily: vars.font.sans,
  fontSize: fontSize.body,
});

globalStyle(`${search} input:focus`, {
  borderColor: vars.color.primary,
  outline: 'none',
});

globalStyle(`${search} input::-webkit-search-cancel-button`, {
  appearance: 'none',
  WebkitAppearance: 'none',
});

// the filters, folded behind their button; open, they take a row of their own under the search
export const filters = style({
  display: 'none',
  selectors: {
    '&[data-open="true"]': {
      display: 'flex',
      flexWrap: 'wrap',
      flexBasis: '100%',
      gap: space.sp3,
    },
  },
});

// a filter with a choice in it: filled green, so what narrows the list shows at a glance
export const activeFilter = style({});

globalStyle(`${activeFilter} > button`, {
  background: vars.color.primary,
  color: vars.color.onAccent,
  '@media': { [forcedColors]: { border: '1.5px solid' } },
});

// outranks the pill's own grey hover
globalStyle(`${activeFilter} > button:hover:not(:disabled)`, {
  '@media': { [hover]: { background: vars.color.primaryHover } },
});

export const filterBtn = style([
  buttonSize,
  {
    display: 'inline-flex',
    alignItems: 'center',
    // the same edge as the search beside it
    border: `1.5px solid ${vars.color.fieldLine}`,
    borderRadius: vars.radius.pill,
    background: vars.color.surface,
    color: vars.color.text,
    fontFamily: vars.font.sans,
    fontWeight: 500,
    cursor: 'pointer',
    ':focus-visible': focusRing,
    selectors: {
      // a filter is set: a green outline and green words with the count, lighter than the filled filters inside
      '&[data-active]': {
        borderColor: vars.color.accent,
        color: vars.color.accent,
      },
    },
    '@media': {
      [hover]: {
        selectors: {
          '&:hover': { background: fill },
        },
      },
    },
  },
]);

export const country = style({
  display: 'grid',
  gridTemplateColumns: '184px minmax(0, 1fr)',
  gap: `${space.sp2} ${space.sp5}`,
  alignItems: 'center',
  margin: `0 0 ${space.sp5}`,
  '@media': { [phone]: { gridTemplateColumns: 'minmax(0, 1fr)' } },
});
// the same stamp as a country on Home's list: a 128 × 80 outline on the band, 16px in
export const countryMap = style({
  boxSizing: 'border-box',
  width: 184,
  height: 112,
  padding: space.sp4,
  borderRadius: vars.radius.lg,
  background: band,
});

globalStyle(`${countryMap} svg`, {
  display: 'block',
  width: '100%',
  height: '100%',
});

// no outline: the fill (or the hatch, for both marks) is the country
export const shape = style({
  selectors: {
    '&[data-mark="set"]': { fill: vars.color.markerSetting },
    '&[data-mark="author"]': { fill: vars.color.markerAuthor },
    '&[data-mark="both"]': { fill: 'url(#shelf-hatch)' },
  },
});

export const countryName = style({
  color: vars.color.text,
  fontFamily: vars.font.display,
  fontSize: fontSize.heading,
  fontWeight: 500,
  lineHeight: 1.15,
});
export const countryMeta = style({
  margin: `${space.sp1} 0 0`,
  color: vars.color.textMuted,
  fontSize: fontSize.meta,
});
export const countryWhy = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: `${space.sp1} ${space.sp4}`,
  margin: `${space.sp2} 0 0`,
  color: vars.color.textSecondary,
  fontSize: fontSize.body,
});

globalStyle(`${countryWhy} span`, {
  display: 'inline-flex',
  gap: space.sp2,
  alignItems: 'center',
});

export const countryActions = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: `${space.sp2} ${space.sp5}`,
  marginTop: space.sp4,
});

/* ---------- the list ---------- */
export const shelfList = style({ borderTop: `1px solid ${vars.color.border}` });

export const yearHead = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: `2px ${space.sp4}`,
  alignItems: 'baseline',
  padding: `${space.sp4} 0 ${space.sp2}`,
  borderBottom: `1px solid ${vars.color.border}`,
  listStyle: 'none',
});

// the year's count sits right, opposite the year
globalStyle(`${yearHead} p`, {
  margin: '0 0 0 auto',
  color: vars.color.textMuted,
  fontSize: fontSize.meta,
});

export const yearTitle = style({
  color: vars.color.text,
  fontFamily: vars.font.display,
  fontSize: fontSize.heading,
  fontWeight: 500,
  fontVariantNumeric: 'lining-nums',
});

export const yearToggle = style({
  ...bareButton,
  display: 'inline-flex',
  gap: space.sp2,
  alignItems: 'center',
  ':focus-visible': {
    ...focusRing,
    borderRadius: vars.radius.sm,
    outlineOffset: 4,
  },
  '@media': { [coarse]: { minHeight: 44 } },
});

globalStyle(`${yearToggle} svg`, {
  width: 16,
  height: 16,
  color: vars.color.textMuted,
  transition: 'rotate .18s cubic-bezier(.2, .8, .25, 1)',
  '@media': { [reducedMotion]: { transition: 'none' } },
});

// folded: the caret points at the year, as a closed row
globalStyle(`${yearToggle}[aria-expanded="false"] svg`, { rotate: '-90deg' });

/* ---------- empty states and more ---------- */
// an "or" between two lines, under Log a book
export const orRule = style({
  display: 'flex',
  gap: space.sp4,
  alignItems: 'center',
  width: 'min(320px, 100%)',
  color: vars.color.textMuted,
  fontFamily: vars.font.display,
  fontStyle: 'italic',
  selectors: {
    '&::before, &::after': {
      content: '""',
      flex: 1,
      borderTop: `1px solid ${vars.color.border}`,
    },
  },
});
// the example to download, on its own line under the CSV note. && outranks the Button's own size
export const noteLink = style({
  display: 'flex',
  margin: `${space.sp2} auto 0`,
  selectors: { '&&': { fontSize: fontSize.meta } },
});

// the row right above the list, close enough to read as its caption: the key to its marks, and its order on the right
export const listHead = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: space.sp3,
  alignItems: 'center',
  marginBottom: space.sp1,
});

// the order sits at the right of the key, also alone on a country page; the pull lines its words up with the list's edge
export const sort = style({ marginRight: `-${space.sp2}`, marginLeft: 'auto' });

// a set filter named beside the folded Filters button: the same green outline, smaller, with an × to remove it
export const chip = style({
  display: 'inline-flex',
  gap: space.sp1,
  alignItems: 'center',
  minHeight: 32,
  padding: `0 ${space.sp3}`,
  border: `1.5px solid ${vars.color.accent}`,
  borderRadius: vars.radius.pill,
  background: 'transparent',
  color: vars.color.accent,
  fontFamily: vars.font.sans,
  fontSize: fontSize.meta,
  fontWeight: 500,
  cursor: 'pointer',
  ':focus-visible': focusRing,
  '@media': {
    [hover]: { selectors: { '&:hover': { background: fill } } },
    [coarse]: { minHeight: 44 },
  },
});

globalStyle(`${chip} svg`, { width: 12, height: 12 });

// what the marks beside the books mean: quiet, above the list
export const key = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: `${space.sp1} ${space.sp4}`,
  margin: 0,
  padding: 0,
  color: vars.color.textSecondary,
  fontSize: fontSize.meta,
  listStyle: 'none',
});

globalStyle(`${key} li`, {
  display: 'inline-flex',
  gap: space.sp2,
  alignItems: 'center',
});

const button = {
  display: 'inline-flex',
  alignItems: 'center',
  borderRadius: vars.radius.pill,
  fontFamily: vars.font.sans,
  fontWeight: 500,
  textDecoration: 'none',
  cursor: 'pointer',
  ':focus-visible': focusRing,
} as const;

export const emptyNote = style({
  maxWidth: '60ch',
  margin: `${space.sp1} 0 ${space.sp4}`,
  color: vars.color.textSecondary,
});
globalStyle(`${emptyNote} p`, { margin: `0 0 ${space.sp2}` });

export const moreBtn = style([
  buttonSize,
  {
    ...button,
    marginTop: space.sp4,
    border: `1px solid ${vars.color.border}`,
    background: vars.color.surface,
    color: vars.color.text,
    '@media': {
      [hover]: {
        selectors: { '&:hover': { background: vars.color.backgroundDeep } },
      },
    },
  },
]);
globalStyle(`${moreBtn} svg`, { width: 16, height: 16 });

/* ---------- Next to read ---------- */
// a new item's row: starts in the olive wash and fades to the page
const freshFade = keyframes({
  from: { background: vars.color.oliveWash },
  to: { background: 'transparent' },
});

export const nextForm = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: `${space.sp3} ${space.sp3}`,
  alignItems: 'start',
  padding: space.sp4,
  borderRadius: vars.radius.lg,
  background: band,
  // in the edit dialog: the sheet is the panel, so no box of its own
  selectors: {
    '&[data-editing]': { padding: 0, background: 'transparent' },
  },
  '@media': { [phone]: { gridTemplateColumns: 'minmax(0, 1fr)' } },
});
export const nextWide = style({ gridColumn: '1 / -1' });
// the form is editing an item: says which
export const nextEditing = style({
  margin: 0,
  color: vars.color.text,
  fontSize: fontSize.body,
  fontWeight: 500,
});

export const fieldLabel = style({
  display: 'block',
  marginBottom: space.sp2,
  color: vars.color.textSecondary,
  fontFamily: vars.font.sans,
  fontSize: fontSize.body,
  fontWeight: 500,
});
export const error = style({
  color: vars.color.error,
  fontSize: fontSize.body,
  fontWeight: 500,
});
export const formRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: `${space.sp3} ${space.sp4}`,
  alignItems: 'center',
});

// in the edit dialog the buttons sit at the right, as in Log a book
globalStyle(`${nextForm}[data-editing] ${formRow}`, {
  justifyContent: 'flex-end',
  marginTop: space.sp2,
});

export const nextList = style({
  margin: `${space.sp5} 0 0`,
  borderTop: `1px solid ${vars.color.border}`,
  listStyle: 'none',
});
export const nextItem = style({
  display: 'grid',
  gridTemplateColumns: '88px minmax(0, 1fr) auto',
  gap: `${space.sp2} ${space.sp4}`,
  alignItems: 'start',
  padding: `${space.sp3} 0`,
  borderBottom: `1px solid ${vars.color.border}`,
  // just saved, at the end of the list: a green wash that fades
  selectors: {
    '&[data-fresh]': { animation: `${freshFade} 2.4s ${easeOut}` },
  },
  '@media': {
    [phone]: { gridTemplateColumns: '72px minmax(0, 1fr)' },
    [reducedMotion]: { animation: 'none' },
  },
});
export const nextStamp = style({
  display: 'grid',
  placeItems: 'center',
  width: 88,
  height: 56,
  borderRadius: vars.radius.sm,
  background: band,
  '@media': { [phone]: { width: 72, height: 48 } },
});

globalStyle(`${nextStamp} svg`, {
  width: 72,
  height: 45,
  '@media': { [phone]: { width: 60, height: 38 } },
});

// half strength: not on the atlas until it's read
export const nextShape = style({
  fill: vars.color.markerAuthor,
  fillOpacity: 0.5,
  selectors: { '&[data-mark="set"]': { fill: vars.color.markerSetting } },
});
// no country yet: a bookmark in its place
export const nextMark = style({ color: vars.color.textMuted });
globalStyle(`${nextStamp} svg${nextMark}`, { width: 20, height: 20 });

export const nextBody = style({ minWidth: 0, overflowWrap: 'break-word' });
export const nextTitle = style({
  display: 'block',
  color: vars.color.text,
  fontFamily: vars.font.display,
  fontSize: fontSize.item,
  lineHeight: 1.2,
});
export const nextAuthor = style({
  display: 'block',
  color: vars.color.textSecondary,
  fontSize: fontSize.body,
});
export const nextMeta = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: `${space.sp1} ${space.sp3}`,
  alignItems: 'center',
  marginTop: space.sp1,
  color: vars.color.textSecondary,
  fontSize: fontSize.meta,
});

globalStyle(`${nextMeta} > span`, {
  display: 'inline-flex',
  gap: space.sp2,
  alignItems: 'center',
});

export const fresh = style({ color: vars.color.accent, fontWeight: 500 });
export const nextActs = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: space.sp1,
  alignItems: 'center',
  // a phone: the row's full width under the stamp and title, Log it first
  '@media': { [phone]: { gridColumn: '1 / -1' } },
});
// the moves: smaller and paler than the rest, a little apart from them; on a phone, last and to the right
export const nextMoves = style({
  display: 'flex',
  marginRight: space.sp2,
  '@media': { [phone]: { order: 1, margin: '0 0 0 auto' } },
});
export const nextMove = style({
  selectors: { '&&': { color: vars.color.textMuted } },
});

globalStyle(`${nextActs} ${nextMove} svg`, { width: 16, height: 16 });

// a move that can't happen here: it keeps its space, but can't be seen or reached
export const nextHidden = style({
  visibility: 'hidden',
  // a phone has no room to spare for it
  '@media': { [phone]: { display: 'none' } },
});
// Log it: the one action with words, the step the list is for
export const nextLog = style({
  selectors: {
    '&&': {
      gap: space.sp1,
      minHeight: 36,
      padding: `0 ${space.sp3}`,
      fontSize: fontSize.meta,
    },
  },
  '@media': { [coarse]: { selectors: { '&&': { minHeight: 44 } } } },
});

globalStyle(`${nextLog} svg`, { width: 16, height: 16 });
// nothing saved yet: a little more air under the form. && outranks EmptyState's own padding
export const nextEmpty = style({
  selectors: { '&&': { paddingTop: space.sp7 } },
});
// the top of the list: the one to read next
export const upNext = style({
  display: 'inline-block',
  marginBottom: space.sp1,
  padding: `0 ${space.sp2}`,
  borderRadius: vars.radius.pill,
  background: vars.color.accent,
  color: vars.color.onAccent,
  fontSize: fontSize.meta,
  fontWeight: 500,
});
// a goal this book would move along
export const nextGoal = style({
  padding: `0 ${space.sp2}`,
  borderRadius: vars.radius.pill,
  background: band,
  color: vars.color.textSecondary,
});
