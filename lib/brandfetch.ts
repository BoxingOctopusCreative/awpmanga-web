/** Brandfetch Logo CDN — https://docs.brandfetch.com/logo-api/overview */

export type BrandfetchIconOptions = {
  width?: number;
  height?: number;
  theme?: 'light' | 'dark';
  type?: 'icon' | 'logo' | 'symbol';
};

const NAV_ICON_SIZE = 24;

export function normalizeBrandfetchDomain(domain: string): string {
  return domain
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\/.*$/, '')
    .toLowerCase();
}

export function buildBrandfetchLogoUrl(
  domain: string,
  options: BrandfetchIconOptions = {}
): string | null {
  const clientId = process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID?.trim();
  if (!clientId) {
    return null;
  }

  const identifier = normalizeBrandfetchDomain(domain);
  if (!identifier) {
    return null;
  }

  const width = options.width ?? NAV_ICON_SIZE;
  const height = options.height ?? NAV_ICON_SIZE;
  const theme = options.theme ?? 'dark';

  // Logo CDN must load in the browser (<img src>) — Next/Image optimization is blocked.
  // Path shape matches Brandfetch Logo API: domain / dimensions / theme / fallback.
  const path = [identifier, `w/${width}`, `h/${height}`, `theme/${theme}`, 'fallback/lettermark'].join(
    '/'
  );

  return `https://cdn.brandfetch.io/${path}?c=${encodeURIComponent(clientId)}`;
}
