export const carbonColors = {
  interactive: {
    primary: '#0f62fe',
    secondary: '#393939',
    danger: '#da1e28',
    ghost: 'transparent'
  },
  text: {
    primary: '#161616',
    secondary: '#525252',
    inverse: '#ffffff'
  },
  background: {
    base: '#f4f4f4',
    layer: '#ffffff',
    inverse: '#161616'
  },
  border: {
    subtle: '#e0e0e0',
    strong: '#8d8d8d'
  }
} as const;

export type CarbonColorToken = keyof typeof carbonColors;
