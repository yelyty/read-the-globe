import { globalStyle, style } from '@vanilla-extract/css';

import { vars } from '../../styles/theme.css';
import {
  bareButton,
  coarse,
  focusRing,
  forcedColors,
  hover,
  reducedMotion,
} from '../../styles/global.css';

// a row of five stars, close together so they read as one rating
export const stars = style({
  display: 'inline-flex',
  alignItems: 'center',
});

export const star = style({
  ...bareButton,
  display: 'inline-grid',
  placeItems: 'center',
  width: 28,
  height: 28,
  borderRadius: vars.radius.sm,
  color: vars.color.textMuted,
  cursor: 'pointer',
  ':focus-visible': focusRing,
  ':disabled': { cursor: 'default' },
  selectors: {
    '&[data-lit]': { color: vars.color.star },
  },
  '@media': {
    [coarse]: { width: 44, height: 44 },
  },
});

// an empty star is an outline; a lit one is filled
globalStyle(`${star} svg`, {
  width: 18,
  height: 18,
  fill: 'transparent',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinejoin: 'round',
  transition: 'fill .12s, color .12s',
  '@media': {
    [reducedMotion]: { transition: 'none' },
    // forced colours drop the fill colour, so a lit star keeps the text colour in full
    [forcedColors]: { stroke: 'CanvasText' },
  },
});

globalStyle(`${star}[data-lit] svg`, {
  fill: 'currentColor',
  '@media': { [forcedColors]: { fill: 'CanvasText' } },
});

// pointing at a star shows the rating it would give: it and the stars before it light up, the ones after go out
globalStyle(`${stars}:has(${star}:hover:not(:disabled)) ${star}`, {
  '@media': { [hover]: { color: vars.color.star } },
});

globalStyle(`${stars}:has(${star}:hover:not(:disabled)) ${star} svg`, {
  '@media': { [hover]: { fill: 'currentColor' } },
});

globalStyle(`${star}:hover:not(:disabled) ~ ${star}`, {
  '@media': { [hover]: { color: vars.color.textMuted } },
});

globalStyle(`${star}:hover:not(:disabled) ~ ${star} svg`, {
  '@media': { [hover]: { fill: 'transparent' } },
});
