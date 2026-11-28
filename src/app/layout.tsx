import type {Metadata, Viewport} from 'next';
import {Permanent_Marker} from 'next/font/google';
import type {ReactNode} from 'react';
import './globals.css';

const permanentMarker = Permanent_Marker({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-permanent-marker',
});

const description =
  'Building product quality into AI-powered engineering workflows. Builder of Vector.';

export const metadata: Metadata = {
  metadataBase: new URL('https://huth.me'),
  title: 'Andrew Huth',
  description,
  openGraph: {
    title: 'Andrew Huth',
    description,
    url: 'https://huth.me',
    siteName: 'Andrew Huth',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#000',
};

type Props = {
  children: ReactNode;
};

export default function RootLayout({children}: Props) {
  return (
    <html lang="en" className={permanentMarker.variable}>
      <body className="bg-paper text-ink font-sans text-lg/relaxed font-light antialiased">
        {children}
      </body>
    </html>
  );
}
