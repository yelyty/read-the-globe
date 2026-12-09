import { globalStyle, style } from '@vanilla-extract/css';

import { fontSize, space, vars } from '../../styles/theme.css';
import { phone } from '../../styles/global.css';

export const list = style({ listStyle: 'none' });
export const row = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1.4fr) auto',
  gap: `${space.sp2} ${space.sp5}`,
  alignItems: 'start',
  padding: `${space.sp3} 0`,
  borderBottom: `1px solid ${vars.color.border}`,
  '@media': {
    // a phone: the cover down the left, the title, author and places beside it, the edit button top right
    [phone]: {
      gridTemplateColumns: 'auto minmax(0, 1fr) auto',
      gap: `0 ${space.sp3}`,
    },
  },
});
// a phone unwraps it, so the cover and the words take their own places in the row's grid
export const rowMain = style({
  minWidth: 0,
  '@media': { [phone]: { display: 'contents' } },
});
// the cover sits to the left of the title and author, which wrap beside it
export const cover = style({
  float: 'left',
  margin: `0 ${space.sp4} ${space.sp1} 0`,
  '@media': {
    [phone]: { float: 'none', gridColumn: 1, gridRow: '1 / 4', margin: 0 },
  },
});
export const rowTitle = style({
  display: 'block',
  color: vars.color.text,
  fontFamily: vars.font.display,
  fontSize: fontSize.item,
  lineHeight: 1.15,
  '@media': { [phone]: { gridColumn: 2, gridRow: 1 } },
});
export const rowAuthor = style({
  display: 'block',
  marginTop: 2,
  color: vars.color.textSecondary,
  fontSize: fontSize.body,
  '@media': { [phone]: { gridColumn: 2, gridRow: 2 } },
});
export const rowMarks = style({
  display: 'flex',
  flexDirection: 'column',
  gap: space.sp1,
  minWidth: 0,
  paddingTop: 2,
  color: vars.color.textSecondary,
  fontSize: fontSize.body,
  '@media': {
    [phone]: { gridColumn: 2, gridRow: 3, marginTop: space.sp2 },
  },
});
export const mark = style({
  display: 'flex',
  gap: space.sp2,
  alignItems: 'baseline',
  minWidth: 0,
  overflowWrap: 'anywhere',
});

export const markCountry = style({
  color: vars.color.textMuted,
  fontStyle: 'normal',
});
export const markNone = style({
  color: vars.color.textMuted,
  fontStyle: 'italic',
});

globalStyle(`${rowAuthor} time`, {
  display: 'block',
  marginTop: 2,
  color: vars.color.textMuted,
  fontSize: fontSize.meta,
  fontVariantNumeric: 'tabular-nums',
  whiteSpace: 'nowrap',
});

export const rowSide = style({
  alignSelf: 'center',
  // the edit button's box is taller than its pencil: pulled up, the pencil lines up with the title
  '@media': {
    [phone]: {
      gridColumn: 3,
      gridRow: '1 / 4',
      alignSelf: 'start',
      marginTop: `-${space.sp2}`,
    },
  },
});
export { srOnly } from '../../styles/global.css';
