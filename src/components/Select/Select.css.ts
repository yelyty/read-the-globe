import { keyframes, style, styleVariants } from '@vanilla-extract/css';

import { fontSize, space, vars } from '../../styles/theme.css';
import {
  coarse,
  easeOut,
  fill,
  fillHover,
  focusRing,
  hover,
  icon,
  pressed,
  reducedMotion,
} from '../../styles/global.css';
import { input } from '../Field/Field.css';

// the footer's type sits on the wrapper too: the landing page has its buttons inherit font and colour
export const wrap = styleVariants({
  compact: {},
  field: {},
  pill: {},
  quiet: {},
  footer: {
    color: vars.color.onAccent,
    fontSize: fontSize.body,
    fontWeight: 500,
  },
});

/* the button: the chosen option, then a caret with room to breathe on the right */
const triggerBase = style({
  display: 'flex',
  gap: space.sp2,
  alignItems: 'center',
  justifyContent: 'space-between',
  fontFamily: vars.font.sans,
  textAlign: 'left',
  cursor: 'pointer',
  ':focus-visible': focusRing,
  ':disabled': { opacity: 0.6, cursor: 'not-allowed' },
});

export const trigger = styleVariants({
  // a small box, as in the account menu's language row
  compact: [
    triggerBase,
    {
      minHeight: 32,
      padding: `0 ${space.sp3}`,
      border: `1px solid ${vars.color.border}`,
      borderRadius: vars.radius.sm,
      background: vars.color.background,
      color: vars.color.text,
      fontSize: fontSize.body,
    },
  ],
  // a form field, like the text inputs beside it
  field: [input, triggerBase, { padding: `0 ${space.sp4} 0 ${space.sp4}` }],
  // a filled pill, as in the Shelf's filters
  pill: [
    triggerBase,
    {
      minHeight: 40,
      padding: `0 ${space.sp4} 0 ${space.sp4}`,
      border: 0,
      borderRadius: vars.radius.pill,
      background: fill,
      color: vars.color.textSecondary,
      fontSize: fontSize.body,
      '@media': {
        [hover]: {
          selectors: { '&:hover:not(:disabled)': { background: fillHover } },
        },
        [coarse]: { minHeight: 44 },
      },
    },
  ],
  // small grey words with a caret, no box: a setting beside the content, as in the Shelf's order above the list
  quiet: [
    triggerBase,
    {
      gap: space.sp1,
      minHeight: 32,
      padding: `0 ${space.sp2}`,
      border: 0,
      borderRadius: vars.radius.pill,
      background: 'transparent',
      color: vars.color.textSecondary,
      fontSize: fontSize.meta,
      '@media': {
        [hover]: {
          selectors: { '&:hover:not(:disabled)': { background: fill } },
        },
        [coarse]: { minHeight: 44 },
      },
    },
  ],
  // the landing footer's tail, on the green: a quiet outlined box
  footer: [
    triggerBase,
    {
      minWidth: 160,
      height: 40,
      padding: `0 ${space.sp4} 0 ${space.sp4}`,
      border: `1.5px solid ${vars.color.onAccentMuted}`,
      borderRadius: vars.radius.sm,
      background: vars.color.primary,
      color: vars.color.onAccent,
      fontSize: fontSize.body,
      fontWeight: 500,
      ':focus-visible': {
        outline: `2px solid ${vars.color.secondaryBright}`,
        outlineOffset: 2,
      },
      '@media': {
        [hover]: {
          selectors: { '&:hover': { background: vars.color.primaryHover } },
        },
      },
    },
  ],
});

// the chosen option's words: cut short with an ellipsis rather than pushing the caret out
export const value = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const caret = style({
  flex: 'none',
  width: 14,
  height: 14,
  transition: `rotate .2s ${easeOut}`,
  selectors: { '[aria-expanded="true"] > &': { rotate: '180deg' } },
  '@media': { [reducedMotion]: { transition: 'none' } },
});

/* the list: a card like the account menu's, in the top layer (a popover) so no dialog or scroll box clips it;
   Select places it under the button, or over it where there's no room below */
const listIn = keyframes({ from: { opacity: 0, ...pressed } });

export const list = style({
  position: 'fixed',
  inset: 'auto',
  maxHeight: 320,
  overflowY: 'auto',
  padding: space.sp1,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  boxShadow: `0 8px 24px rgba(${vars.shadow.ink}, .12)`,
  background: vars.color.surface,
  color: vars.color.text,
  listStyle: 'none',
  animation: `${listIn} .15s ${easeOut}`,
  ':focus-visible': { outline: 'none' }, // the active option shows where focus is
  '@media': { [reducedMotion]: { animation: 'none' } },
});

export const option = style({
  display: 'flex',
  gap: space.sp4,
  alignItems: 'center',
  justifyContent: 'space-between',
  minHeight: 40,
  padding: `0 ${space.sp3}`,
  borderRadius: vars.radius.sm,
  color: vars.color.textSecondary,
  fontFamily: vars.font.sans,
  fontSize: fontSize.body,
  fontWeight: 500,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  selectors: {
    '&[aria-selected="true"]': { color: vars.color.text },
    '&[data-active]': {
      background: vars.color.primary,
      color: vars.color.onAccent,
    },
  },
});

export const check = style(icon);
