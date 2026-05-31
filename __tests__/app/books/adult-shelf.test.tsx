import { render, screen } from '@testing-library/react';
import { isAgeVerified } from '@/lib/age-verification';
import { getBooksByShelf } from '@/lib/books-query';

jest.mock('@/components/AgeGate', () => ({
  AgeGate: () => <div>Age verification</div>,
}));

jest.mock('@/components/BooksListing', () => ({
  BooksListing: ({ title }: { title: string }) => <div>{title}</div>,
}));

jest.mock('@/lib/age-verification', () => ({
  ...jest.requireActual('@/lib/age-verification'),
  isAgeVerified: jest.fn(),
}));

jest.mock('@/lib/books-query', () => ({
  getBooksByShelf: jest.fn(),
}));

const mockIsAgeVerified = isAgeVerified as jest.MockedFunction<typeof isAgeVerified>;
const mockGetBooksByShelf = getBooksByShelf as jest.MockedFunction<typeof getBooksByShelf>;

describe('Books adult shelf page', () => {
  beforeEach(() => {
    mockIsAgeVerified.mockReset();
    mockGetBooksByShelf.mockReset();
    mockGetBooksByShelf.mockResolvedValue([]);
  });

  it('shows age gate when not verified', async () => {
    mockIsAgeVerified.mockResolvedValue(false);

    const { default: BooksShelfPage } = await import('@/app/books/[shelf]/page');
    const ui = await BooksShelfPage({ params: Promise.resolve({ shelf: 'adult' }) });
    render(ui);

    expect(screen.getByText('Age verification')).toBeInTheDocument();
    expect(mockGetBooksByShelf).not.toHaveBeenCalled();
  });

  it('loads adult books when verified', async () => {
    mockIsAgeVerified.mockResolvedValue(true);

    const { default: BooksShelfPage } = await import('@/app/books/[shelf]/page');
    const ui = await BooksShelfPage({ params: Promise.resolve({ shelf: 'adult' }) });
    render(ui);

    expect(screen.getByText('Adult')).toBeInTheDocument();
    expect(mockGetBooksByShelf).toHaveBeenCalledWith('adult');
  });
});
