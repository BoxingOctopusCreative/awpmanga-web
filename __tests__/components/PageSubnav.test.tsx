import { render, screen } from '@testing-library/react';
import { PageSubnav } from '@/components/PageSubnav';

const mockUsePathname = jest.fn();

jest.mock('next/navigation', () => ({
  usePathname: () => mockUsePathname(),
}));

describe('PageSubnav', () => {
  it('renders the About title on the about page', () => {
    mockUsePathname.mockReturnValue('/about');

    render(<PageSubnav />);

    expect(screen.getByRole('region', { name: 'Page section' })).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('renders the Shop title on the shop page', () => {
    mockUsePathname.mockReturnValue('/shop');

    render(<PageSubnav />);

    expect(screen.getByRole('region', { name: 'Page section' })).toBeInTheDocument();
    expect(screen.getByText('Shop')).toBeInTheDocument();
  });

  it('renders the current shelf title on book category pages', () => {
    mockUsePathname.mockReturnValue('/books/adult');

    render(<PageSubnav />);

    expect(screen.getByRole('region', { name: 'Book category' })).toBeInTheDocument();
    expect(screen.getByText('Adult')).toBeInTheDocument();
  });

  it('renders nothing on routes without a subnav title', () => {
    mockUsePathname.mockReturnValue('/books');

    const { container } = render(<PageSubnav />);

    expect(container).toBeEmptyDOMElement();
  });
});
