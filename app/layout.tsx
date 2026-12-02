import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';

// Elegant serif matching the Flow Motion logo wordmark — used for select display
// headings. The body stays on the Helvetica system stack.
//
// Self-hosted (next/font/local) rather than next/font/google so the production
// build never has to fetch from Google Fonts at build time — a cold Vercel
// build with no cache was intermittently failing that fetch. The .woff2 is the
// latin-subset variable file; weights 500 and 600 are instances of it.
const logoFont = localFont({
  src: [
    { path: './fonts/cormorant-garamond-latin.woff2', weight: '500', style: 'normal' },
    { path: './fonts/cormorant-garamond-latin.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-logo',
  display: 'swap',
});
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';
import NewsletterPopup from '@/components/NewsletterPopup';
import Analytics from '@/components/Analytics';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, BUSINESS } from '@/lib/site';
import { websiteSchema } from '@/lib/seo';

// Helvetica throughout (matches the brand). Helvetica isn't a webfont — it's a
// system face — so we use the native stack rather than next/font, falling back
// to Arial where Helvetica isn't installed.

const TITLE_DEFAULT = 'Flow Motion Personal Training | 1:1 Online Fitness Coaching | Spokane, WA';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE_DEFAULT,
    template: '%s | Flow Motion Personal Training',
  },
  description: BUSINESS.description,
  applicationName: BUSINESS.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: BUSINESS.name,
    locale: 'en_US',
    url: SITE_URL,
    title: TITLE_DEFAULT,
    description: BUSINESS.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE_DEFAULT,
    description: BUSINESS.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={logoFont.variable}>
      <body>
        <JsonLd data={websiteSchema()} />
        <SiteHeader />
        <main><PageTransition>{children}</PageTransition></main>
        <SiteFooter />
        <NewsletterPopup />
        <Analytics />
      </body>
    </html>
  );
}
