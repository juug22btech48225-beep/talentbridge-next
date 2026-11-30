import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, Instrument_Serif, Geist_Mono } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import Cursor from '@/components/Cursor';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Intro from '@/components/Intro';
import { TransitionProvider } from '@/components/PageTransition';
import { SITE } from '@/lib/content';

const sans = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap', weight: ['300', '400', '500', '700', '800'] });
const serif = Instrument_Serif({ subsets: ['latin'], variable: '--font-serif', display: 'swap', weight: '400', style: ['normal', 'italic'] });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3073'),
  title: { default: 'Talentbridge — Building companies for an autonomous world', template: '%s — Talentbridge' },
  description: "Talentbridge is Singapore's global technology holding group. We invest our own capital, operate from within, and hold proprietary IP designed to compound.",
  openGraph: {
    title: 'Talentbridge — Building companies for an autonomous world',
    description: 'A Singapore institution. Built for the world.',
    siteName: 'Talentbridge', type: 'website', images: ['/img/aerial-singapore.jpg']
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/icon.svg' }
};
export const viewport: Viewport = { themeColor: '#070707', width: 'device-width', initialScale: 1 };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  legalName: SITE.legal,
  email: SITE.email,
  address: { '@type': 'PostalAddress', streetAddress: 'Level 8, 2 Venture Drive', postalCode: '608526', addressCountry: 'SG' },
  description: "Singapore's global technology holding group."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:rounded focus:bg-paper focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
        <Intro />
        <SmoothScroll />
        <Cursor />
        <div className="grain" aria-hidden="true" />
        <TransitionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </TransitionProvider>
      </body>
    </html>
  );
}
