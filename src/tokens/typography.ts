export const typographyScale = {
  heading01: {
    fontSize: '1.5rem',
    lineHeight: '2rem',
    fontWeight: 600
  },
  heading02: {
    fontSize: '2rem',
    lineHeight: '2.5rem',
    fontWeight: 600
  },
  body01: {
    fontSize: '1rem',
    lineHeight: '1.5rem',
    fontWeight: 400
  },
  label01: {
    fontSize: '0.875rem',
    lineHeight: '1.125rem',
    fontWeight: 600
  }
} as const;

export type TypographyToken = keyof typeof typographyScale;
