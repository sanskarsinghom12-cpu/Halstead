import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import SearchOverlay from '@/components/SearchOverlay';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
});

const SITE_URL = 'https://halstead.example.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'HALSTEAD — Built to Last, Worn to Prove It',
    template: '%s — HALSTEAD',
  },
  description:
    'HALSTEAD makes heavyweight essentials — hoodies, denim, cargos, and outerwear — cut from honest materials and built to outlast trend cycles. Free US shipping over $150.',
  keywords: ['premium streetwear', 'heavyweight hoodie', 'selvedge denim', 'American clothing brand', 'HALSTEAD'],
  authors: [{ name: 'HALSTEAD' }],
  openGraph: {
    title: 'HALSTEAD — Built to Last, Worn to Prove It',
    description:
      'Heavyweight essentials cut from honest materials. Explore hoodies, denim, cargos, and outerwear built to outlast trend cycles.',
    url: SITE_URL,
    siteName: 'HALSTEAD',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1200&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'HALSTEAD — Heavyweight essentials',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HALSTEAD — Built to Last, Worn to Prove It',
    description: 'Heavyweight essentials cut from honest materials.',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F3F0E9' },
    { media: '(prefers-color-scheme: dark)', color: '#0B0B0C' },
  ],
  width: 'device-width',
  initialScale: 1,
};

// Runs before hydration so the correct theme paints on first frame — no flash.
const themeInitScript = `
  (function() {
    try {
      var stored = localStorage.getItem('halstead-theme');
      var isDark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.classList.toggle('dark', isDark);
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        <Navbar />
        <CartDrawer />
        <SearchOverlay />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
