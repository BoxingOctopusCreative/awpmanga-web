'use client';

import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { Provider, defaultTheme } from '@adobe/react-spectrum';

export function SpectrumProviders({ children }: { children: ReactNode }) {
  const router = useRouter();

  return (
    <Provider
      UNSAFE_className="awp-spectrum-provider"
      UNSAFE_style={{ backgroundColor: 'transparent' }}
      theme={defaultTheme}
      colorScheme="light"
      locale="en-US"
      router={{
        navigate: (href) => {
          router.push(href);
        },
      }}
    >
      {children}
    </Provider>
  );
}
