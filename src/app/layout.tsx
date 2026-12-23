import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { SITE_BRAND } from '@/data/site';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

const nunito = localFont({
  src: [
    {
      path: '../fonts/nunito-latin-600-normal.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../fonts/nunito-latin-700-normal.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../fonts/nunito-latin-800-normal.woff2',
      weight: '800',
      style: 'normal',
    },
  ],
  variable: '--font-nunito',
  display: 'swap',
  fallback: ['ui-rounded', 'Segoe UI', 'system-ui', 'sans-serif'],
});

const dmSans = localFont({
  src: [
    {
      path: '../fonts/dm-sans-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/dm-sans-latin-500-normal.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../fonts/dm-sans-latin-700-normal.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-dm-sans',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_BRAND.name} | ${SITE_BRAND.groupIdentity}`,
    template: `%s | ${SITE_BRAND.name}`,
  },
  description: SITE_BRAND.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FFFAEF] text-[#192E25]">
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
