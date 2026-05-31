import '@testing-library/jest-dom';
import React from 'react';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

jest.mock('@portabletext/react', () => ({
  PortableText: ({ value }: { value: Array<{ children?: Array<{ text?: string }> }> }) => (
    React.createElement(
      'div',
      { 'data-testid': 'portable-text' },
      value?.map((block) => block.children?.map((child) => child.text).join('')).join(' ')
    )
  ),
}));

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({
    unoptimized: _unoptimized,
    fill: _fill,
    priority: _priority,
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement> & {
    unoptimized?: boolean;
    fill?: boolean;
    priority?: boolean;
  }) => React.createElement('img', { ...props, alt: props.alt }),
}));

jest.mock('next-sanity', () => ({
  groq: (strings: TemplateStringsArray, ...values: string[]) =>
    strings.reduce((out, str, i) => out + str + (values[i] ?? ''), ''),
}));

/** Avoid loading @sanity/image-url (ESM) in Jest; support width/height/auto chains used by pages. */
jest.mock('@/lib/sanity.image', () => ({
  urlForImage: jest.fn(() => {
    const chain = {
      width: jest.fn().mockReturnThis(),
      height: jest.fn().mockReturnThis(),
      auto: jest.fn().mockReturnThis(),
      url: jest.fn(() => 'https://cdn.sanity.io/images/test/image.png'),
    };
    return chain;
  }),
}));
