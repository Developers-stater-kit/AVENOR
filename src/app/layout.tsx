import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter_Tight, Geist_Mono } from 'next/font/google';
import '@/styles/tokens.css';
import '@/styles/globals.css';
import '@/styles/typography.css';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { StageProvider } from '@/components/motion/Stage';
import { TransitionProvider } from '@/components/motion/Transition';
import { Preloader } from '@/components/motion/Preloader';
import { Cursor } from '@/components/motion/Cursor';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileBar } from '@/components/layout/MobileBar';

// OFL-licensed families (Google Fonts), self-hosted by next/font.
const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz', 'SOFT', 'WONK'],
  variable: '--font-fraunces',
  display: 'swap',
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
  // Small labels only: not worth competing with the hero image and display face at load.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://avenor.example'),
  title: 'AVENOR — Measured, then built.',
  description:
    'AVENOR develops a small number of architectural residences in five Indian cities. Plans, specifications and RERA filings published in full.',
  openGraph: {
    title: 'AVENOR — Measured, then built.',
    description:
      'Architectural residences in five Indian cities. Plans, specifications and RERA filings published in full.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'AVENOR — Measured, then built.' }],
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#141412',
};

/*
 * Runs before first paint: decides whether the opening sequence plays, so the
 * page underneath never flashes. First visit in a session → 'play'.
 * Returning visit, reduced motion or no storage → 'skip'.
 */
// Decides, before first paint, whether the opening sequence plays:
//   homepage — every full load and every reload;
//   other pages — only the first landing of the session;
//   never on back/forward navigation or with reduced motion.
const introScript = `(function(){var d=document.documentElement;try{var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var n=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0]||{}).type;var s=window.sessionStorage.getItem('avenor-intro');var home=location.pathname==='/';var p=!r&&n!=='back_forward'&&(home||!s);if(p)window.sessionStorage.setItem('avenor-intro','1');d.setAttribute('data-intro',p?'play':'skip');}catch(e){d.setAttribute('data-intro','skip');}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${fraunces.variable} ${interTight.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body suppressHydrationWarning>
        <MotionProvider>
          <StageProvider>
            <TransitionProvider>
              <a href="#main-content" className="skip-link">
                Skip to content
              </a>
              <Preloader />
              <Cursor />
              <Header />
              <main id="main-content">{children}</main>
              <Footer />
              <MobileBar />
            </TransitionProvider>
          </StageProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
