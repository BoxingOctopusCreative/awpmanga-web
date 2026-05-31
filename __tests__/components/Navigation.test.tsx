import { renderWithSpectrum } from '@/test-utils/renderSpectrum';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Navigation } from '@/components/Navigation';

describe('Navigation', () => {
  it('renders the logo with correct alt text', () => {
    renderWithSpectrum(<Navigation />);
    expect(screen.getByAltText('Alpha Wave Productions')).toBeInTheDocument();
  });

  it('renders primary sections including About', () => {
    renderWithSpectrum(<Navigation />);
    expect(screen.queryByRole('link', { name: /^home$/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /alpha wave productions home/i })).toHaveAttribute(
      'href',
      '/'
    );
    expect(screen.getByRole('link', { name: /^about$/i })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('button', { name: /books menu/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^shop$/i })).toHaveAttribute('href', '/shop');
    expect(screen.queryByRole('link', { name: /^contact$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /social links menu/i })).not.toBeInTheDocument();
  });

  it('links Books shelf via Books submenu', async () => {
    const user = userEvent.setup();
    renderWithSpectrum(<Navigation />);

    await user.click(screen.getByRole('button', { name: /books menu/i }));
    const adult = await screen.findByRole('menuitem', { name: /^adult$/i });
    expect(adult).toHaveAttribute('href', '/books/adult');
  });

  it('renders CMS social links with Brandfetch icons on the right', () => {
    renderWithSpectrum(
      <Navigation
        socialLinks={[
          {
            _id: 'social-1',
            label: 'Ryan Draga on GitHub',
            url: 'https://github.com/boxingoctopuscreative',
            brandfetchDomain: 'github.com',
            iconTheme: 'dark',
            iconUrl:
              'https://cdn.brandfetch.io/github.com/w/24/h/24/theme/dark/fallback/lettermark?c=test',
          },
        ]}
      />
    );

    const link = screen.getByRole('link', { name: 'Ryan Draga on GitHub' });
    expect(link).toHaveAttribute('href', 'https://github.com/boxingoctopuscreative');
    expect(link).toHaveAttribute('target', '_blank');
    expect(screen.getByRole('list', { name: 'Social links' })).toHaveClass('awp-nav-social');
    expect(screen.getAllByRole('link', { name: 'Ryan Draga on GitHub' })).toHaveLength(1);
    expect(screen.getByRole('tooltip', { name: 'Ryan Draga on GitHub' })).toHaveTextContent(
      'Ryan Draga on GitHub'
    );
  });
});
