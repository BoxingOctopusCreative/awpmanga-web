import 'react';

export {};

declare module 'react' {
  // Generic must match React's IframeHTMLAttributes signature for module augmentation.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface IframeHTMLAttributes<T> {
    /** Legacy HTML attribute for iframe transparency (e.g. Discord widget). */
    allowtransparency?: string | boolean;
  }
}

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}
