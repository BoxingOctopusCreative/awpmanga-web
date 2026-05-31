import { render, screen } from '@testing-library/react';
import BooksPage from '@/app/books/page';
import { sanityClient, isSanityConfigured } from '@/lib/sanity.client';

jest.mock('@/lib/sanity.client', () => ({
  sanityClient: {
    fetch: jest.fn(),
  },
  isSanityConfigured: jest.fn(),
}));

const mockBooks = [
  {
    _id: 'book-1',
    bookTitle: { text: "Ryan Draga's Nerd Emporium", url: 'https://ryandraga.me' },
    bookDescription: [
      {
        _key: 'desc-1',
        _type: 'block',
        children: [{ _key: 'span-1', _type: 'span', text: 'My Personal Blog.' }],
      },
    ],
    bookImage: {
      asset: { _type: 'image' },
      alt: "Ryan Draga's Nerd Emporium",
      url: 'https://ryandraga.me',
    },
  },
  {
    _id: 'book-2',
    bookTitle: { text: 'My Life In Music', url: 'https://mylifeinmusic.me' },
    bookDescription: [
      {
        _key: 'desc-2',
        _type: 'block',
        children: [{ _key: 'span-2', _type: 'span', text: 'Music catalog project.' }],
      },
    ],
    bookImage: {
      asset: { _type: 'image' },
      alt: 'My Life In Music',
      url: 'https://mylifeinmusic.me',
    },
  },
];

const mockIsSanityConfigured = isSanityConfigured as jest.MockedFunction<typeof isSanityConfigured>;
const mockFetch = sanityClient.fetch as jest.MockedFunction<typeof sanityClient.fetch>;

describe('Books page', () => {
  beforeEach(() => {
    mockIsSanityConfigured.mockReturnValue(true);
    mockFetch.mockResolvedValue(mockBooks);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders the Books title', async () => {
    render(await BooksPage());
    expect(screen.getByText('Books')).toBeInTheDocument();
  });

  it('renders book images with alt text from Sanity', async () => {
    render(await BooksPage());
    expect(screen.getByRole('img', { name: /ryan draga's nerd emporium/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /my life in music/i })).toBeInTheDocument();
  });

  it('renders image src from url builder', async () => {
    render(await BooksPage());
    const img = screen.getByRole('img', { name: /ryan draga's nerd emporium/i });
    expect(img).toHaveAttribute('src', expect.stringContaining('cdn.sanity.io/images/test/image.png'));
  });

  it('book image and title links use Sanity URLs', async () => {
    render(await BooksPage());
    const nerdLinks = screen.getAllByRole('link', { name: /ryan draga's nerd emporium/i });
    expect(nerdLinks).toHaveLength(2);
    nerdLinks.forEach((link) => {
      expect(link).toHaveAttribute('href', 'https://ryandraga.me');
      expect(link).toHaveAttribute('target', '_blank');
    });
  });

  it('shows setup message when Sanity is not configured', async () => {
    mockIsSanityConfigured.mockReturnValue(false);
    render(await BooksPage());

    expect(
      screen.getByText(/add `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`/i)
    ).toBeInTheDocument();
    expect(mockFetch).not.toHaveBeenCalled();
  });
});
