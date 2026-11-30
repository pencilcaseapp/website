/** The place of an item in a staggered animation, as `--i` for its CSS. */
export const stagger = (index: number) =>
  ({ '--i': index }) as React.CSSProperties;
