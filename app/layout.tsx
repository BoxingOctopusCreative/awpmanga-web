import type { ReactNode } from 'react';
import { Bebas_Neue, Sofia_Sans_Condensed } from 'next/font/google';
import { BRAND_FAVICON_SRC } from '@/lib/brand';
import { Analytics } from './Analytics';
import { AppChrome } from '@/components/AppChrome';
import { SpectrumProviders } from '@/components/SpectrumProviders';
import { getSocialLinksForNav } from '@/lib/social-links-query';
import './globals.css';

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas',
  display: 'swap',
});

const sofiaSansCondensed = Sofia_Sans_Condensed({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-sofia-sans-condensed',
  display: 'swap',
});

export const viewport = {
  themeColor: '#e5e5e5',
};

export const metadata = {
  title: 'Alpha-Wave Productions',
  description: 'Alpha-Wave Productions is a Small Toronto-Based Comic Book Studio, Focused on releasing great titles in the manga style.',
  openGraph: {
    url: 'https://awpmanga.ca',
  },
  icons: {
    icon: BRAND_FAVICON_SRC,
    apple: BRAND_FAVICON_SRC,
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const socialLinks = await getSocialLinksForNav();

  return (
    <html lang="en" className={`${bebasNeue.variable} ${sofiaSansCondensed.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
            `,
          }}
        />
      </head>
      <body className="awp-shell">
        <Analytics />
        <SpectrumProviders>
          <AppChrome socialLinks={socialLinks}>{children}</AppChrome>
        </SpectrumProviders>
      </body>
    </html>
  );
}
