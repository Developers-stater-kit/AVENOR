import type { Metadata } from 'next';
import { Newsreader, Hanken_Grotesk } from 'next/font/google';
import '@/styles/tokens.css';
import '@/styles/globals.css';
import '@/styles/typography.css';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { ScrollProgressBar } from '@/components/motion/ScrollProgressBar';
import { OpeningSequence } from '@/components/motion/OpeningSequence';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { VisitBar } from '@/components/layout/VisitBar';

const newsreader = Newsreader({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500'],
  variable: '--font-newsreader',
  display: 'swap',
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-hanken-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://avenor.example'),
  title: 'AVENOR — Measured, then built.',
  description:
    "AVENOR develops residences in India's cities with one discipline: design the building first, and let it speak for itself.",
  openGraph: {
    title: 'AVENOR — Measured, then built.',
    description:
      'Architectural residences in five Indian cities. Plans, specifications and RERA filings published in full.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'AVENOR — Measured, then built.' }],
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${hankenGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="has-visit-bar" suppressHydrationWarning>
        <MotionProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <ScrollProgressBar />
          <OpeningSequence />
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <VisitBar />
        </MotionProvider>
      </body>
    </html>
  );
}
