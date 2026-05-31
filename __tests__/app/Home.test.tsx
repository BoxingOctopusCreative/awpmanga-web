import { render, screen } from '@testing-library/react';
import Home from '@/app/page';
import { sanityClient, isSanityConfigured } from '@/lib/sanity.client';

jest.mock('@/lib/sanity.client', () => ({
  sanityClient: {
    fetch: jest.fn(),
  },
  isSanityConfigured: jest.fn(),
}));

const mockCarouselSlides = [
  {
    _id: 'carousel-1',
    image: {
      asset: { _type: 'image' },
      alt: 'Carousel slide one',
    },
  },
];

const mockIsSanityConfigured = isSanityConfigured as jest.MockedFunction<typeof isSanityConfigured>;
const mockFetch = sanityClient.fetch as jest.MockedFunction<typeof sanityClient.fetch>;

describe('Home page', () => {
  beforeEach(() => {
    mockIsSanityConfigured.mockReturnValue(true);
    mockFetch.mockResolvedValue(mockCarouselSlides);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders the brand logo over the carousel', async () => {
    render(await Home());
    const carousel = screen.getByRole('region', { name: /featured images/i });
    expect(carousel).toContainElement(
      screen.getByRole('img', { name: /alpha wave productions/i })
    );
  });

  it('logo has correct src', async () => {
    render(await Home());
    const carousel = screen.getByRole('region', { name: /featured images/i });
    const img = carousel.querySelector('img[alt="Alpha Wave Productions"]');
    expect(img).toHaveAttribute('src', expect.stringContaining('assets.awpmanga.ca/brand/logo.png'));
  });

  it('renders carousel slides from Sanity', async () => {
    render(await Home());
    const carousel = screen.getByRole('region', { name: /featured images/i });
    expect(carousel).toContainElement(
      screen.getByRole('img', { name: /carousel slide one/i })
    );
  });
});
