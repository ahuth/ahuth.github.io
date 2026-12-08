import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import './globals.css';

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
    <html lang="en">
      <body className="text-ink mx-auto min-h-screen max-w-3xl bg-black px-5 py-10 font-sans text-base/6 font-normal sm:px-8 sm:py-16">
        {children}
      </body>
    </html>
  );
}
