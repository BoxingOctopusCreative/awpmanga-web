import { render, screen } from '@testing-library/react';
import { renderWithSpectrum } from '@/test-utils/renderSpectrum';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import Home from '@/app/page';
import Books from '@/app/books/page';
import NotFound from '@/app/not-found';
import { sanityClient, isSanityConfigured } from '@/lib/sanity.client';

jest.mock('@/lib/sanity.client', () => ({
  sanityClient: {
    fetch: jest.fn(),
  },
  isSanityConfigured: jest.fn(),
}));

const VALID_INTERNAL_PATHS = [
  '/',
  '/about',
  '/books',
  '/books/adult',
  '/books/all-ages',
  '/books/ben-dunn-classics',
  '/shop',
];

function getAllLinks(container: HTMLElement): HTMLAnchorElement[] {
  return Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href]'));
}

function getLinkHrefs(container: HTMLElement): string[] {
  return getAllLinks(container).map((a) => (a.getAttribute('href') ?? '').trim());
}

const mockBooks = [
  {
    _id: 'book-1',
    bookTitle: { text: "Ryan Draga's Nerd Emporium", url: 'https://ryandraga.me' },
    bookDescription: [],
    bookImage: {
      asset: { _type: 'image' },
      alt: "Ryan Draga's Nerd Emporium",
      url: 'https://ryandraga.me',
    },
  },
  {
    _id: 'book-2',
    bookTitle: { text: 'My Life In Music', url: 'https://mylifeinmusic.me' },
    bookDescription: [],
    bookImage: {
      asset: { _type: 'image' },
      alt: 'My Life In Music',
      url: 'https://mylifeinmusic.me',
    },
  },
];

const mockIsSanityConfigured = isSanityConfigured as jest.MockedFunction<typeof isSanityConfigured>;
const mockFetch = sanityClient.fetch as jest.MockedFunction<typeof sanityClient.fetch>;

beforeEach(() => {
  mockIsSanityConfigured.mockReturnValue(true);
  mockFetch.mockResolvedValue(mockBooks);
});

afterEach(() => {
  jest.clearAllMocks();
});

describe('All links have valid hrefs', () => {
  it('Navigation top-level links have valid hrefs', () => {
    const { container } = renderWithSpectrum(<Navigation />);
    const hrefs = getLinkHrefs(container);
    expect(hrefs.length).toBeGreaterThan(0);
    hrefs.forEach((href) => {
      expect(href).toBeTruthy();
      if (href.startsWith('/')) {
        expect(VALID_INTERNAL_PATHS).toContain(href);
      } else if (href.startsWith('mailto:')) {
        expect(href).toMatch(/^mailto:/);
      } else {
        expect(href).toMatch(/^https?:\/\//);
      }
    });
  });

  it('Footer links have valid hrefs', () => {
    const { container } = render(<Footer />);
    const hrefs = getLinkHrefs(container);
    expect(hrefs.length).toBeGreaterThan(0);
    hrefs.forEach((href) => {
      expect(href).toBeTruthy();
      expect(href).toMatch(/^https?:\/\//);
    });
  });

  it('Books page project links have valid hrefs', async () => {
    const { container } = render(await Books());
    const hrefs = getLinkHrefs(container);
    expect(hrefs.length).toBe(4);
    hrefs.forEach((href) => {
      expect(href).toBeTruthy();
      expect(href).toMatch(/^https?:\/\//);
    });
  });

  it('Home page has no standalone links (only nav/footer when in layout)', () => {
    const { container } = render(<Home />);
    const links = getAllLinks(container);
    expect(links.length).toBe(0);
  });

  it('About page has no links in content', async () => {
    mockIsSanityConfigured.mockReturnValue(false);
    const { default: About } = await import('@/app/about/page');
    const ui = await About();
    const { container } = render(ui);
    const links = getAllLinks(container);
    expect(links.length).toBe(0);
  });

  it('Not-found page has no links in content', () => {
    const { container } = render(<NotFound />);
    const links = getAllLinks(container);
    expect(links.length).toBe(0);
  });
});

describe('All expected links are present and resolve to correct targets', () => {
  it('Navigation exposes brand home route', () => {
    const { container } = renderWithSpectrum(<Navigation />);
    const hrefs = getLinkHrefs(container);
    expect(hrefs.filter((h) => h === '/').length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByRole('link', { name: /^home$/i })).not.toBeInTheDocument();
  });

  it('Footer contains expected external links', () => {
    const { container } = render(<Footer />);
    const hrefs = getLinkHrefs(container);
    expect(hrefs).toContain('https://boxingoctop.us');
  });

  it('Books page links resolve to expected project URLs', async () => {
    const { container } = render(await Books());
    const hrefs = getLinkHrefs(container);
    expect(hrefs).toContain('https://ryandraga.me');
    expect(hrefs).toContain('https://mylifeinmusic.me');
  });
});
