import type { PropsWithChildren } from 'react';
import { useEffect } from 'react';

export type Theme = 'white' | 'g10' | 'g90' | 'g100';

const themeToDataAttribute: Record<Theme, string> = {
  white: 'white',
  g10: 'g10',
  g90: 'g90',
  g100: 'g100'
};

export interface ThemeProviderProps extends PropsWithChildren {
  theme?: Theme;
  applyToBody?: boolean;
}

export function ThemeProvider({ theme = 'white', applyToBody = false, children }: ThemeProviderProps) {
  useEffect(() => {
    if (!applyToBody) return;
    const previous = document.body.dataset.theme;
    document.body.dataset.theme = themeToDataAttribute[theme];
    return () => {
      if (previous) {
        document.body.dataset.theme = previous;
      } else {
        delete document.body.dataset.theme;
      }
    };
  }, [theme, applyToBody]);

  if (applyToBody) {
    return <>{children}</>;
  }

  return <div data-theme={themeToDataAttribute[theme]}>{children}</div>;
}
