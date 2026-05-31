import { buildBrandfetchLogoUrl, normalizeBrandfetchDomain } from '@/lib/brandfetch';

describe('brandfetch', () => {
  const originalClientId = process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID;

  afterEach(() => {
    if (originalClientId === undefined) {
      delete process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID;
    } else {
      process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID = originalClientId;
    }
  });

  it('normalizes domains from URLs', () => {
    expect(normalizeBrandfetchDomain('https://www.LinkedIn.com/in/foo')).toBe('www.linkedin.com');
  });

  it('builds a Logo CDN URL with client id and nav defaults', () => {
    process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID = 'test-client-id';
    const url = buildBrandfetchLogoUrl('github.com', { theme: 'dark' });
    expect(url).toBe(
      'https://cdn.brandfetch.io/github.com/w/24/h/24/theme/dark/fallback/lettermark?c=test-client-id'
    );
  });

  it('returns null when client id is missing', () => {
    delete process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID;
    expect(buildBrandfetchLogoUrl('github.com')).toBeNull();
  });
});
