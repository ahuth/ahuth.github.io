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
      <body className="mx-auto min-h-screen max-w-xl bg-black px-5 py-8 font-sans text-xl font-light text-white sm:py-12">
        {children}
      </body>
    </html>
  );
}
