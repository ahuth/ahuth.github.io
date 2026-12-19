import type {Metadata} from 'next';
import {Inter} from 'next/font/google';
import type {ReactNode} from 'react';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Andrew Huth',
  description:
    'Building accessibility and UX quality into the engineering process, especially when agents are writing the code.',
};

type Props = {
  children: ReactNode;
};

export default function RootLayout({children}: Props) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
