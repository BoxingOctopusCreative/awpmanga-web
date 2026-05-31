import type { ReactNode } from 'react';

export { viewport } from 'next-sanity/studio';

export default function StudioLayout({ children }: { children: ReactNode }) {
  return children;
}
