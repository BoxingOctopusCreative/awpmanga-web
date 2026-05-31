import type { ReactElement, ReactNode } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { Provider, defaultTheme } from '@adobe/react-spectrum';

function Wrapper({ children }: { children: ReactNode }) {
  return (
    <Provider theme={defaultTheme} colorScheme="light" locale="en-US">
      {children}
    </Provider>
  );
}

export function renderWithSpectrum(ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) {
  return render(ui, { wrapper: Wrapper, ...options });
}
