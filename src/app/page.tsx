import type {ReactNode} from 'react';
import ContactForm from '@/components/ContactForm';
import Link from '@/components/Link';
import {EMAIL} from '@/config';

const channels = [
  {name: 'YouTube', href: 'https://www.youtube.com/@AndrewHuth'},
  {name: 'Substack', href: 'https://andrewhuth.substack.com'},
  {name: 'LinkedIn', href: 'https://www.linkedin.com/in/andrewhuth2'},
  {name: 'GitHub', href: 'https://github.com/ahuth'},
];

export default function Home() {
  return (
    <div className="mx-auto max-w-xl px-5 py-10 sm:py-14">
      <header>
        <h1 className="font-display text-4xl sm:text-5xl">Andrew Huth</h1>
        <p className="mt-3 text-xl/snug font-normal sm:text-2xl/snug">
          Building product quality into{' '}
          <span className="whitespace-nowrap">AI-powered</span> engineering
          workflows.
        </p>
      </header>

      <main>
        <Section title="Links">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {channels.map((channel) => (
              <li key={channel.name}>
                <Link href={channel.href}>{channel.name}</Link>
              </li>
            ))}
          </ul>
        </Section>

        <a
          href="https://getvector.sh"
          className="hover:border-muted border-rule mt-10 block rounded-xl border px-5 py-4 transition-colors sm:mt-12"
        >
          <p className="text-muted text-sm font-medium tracking-wide uppercase">
            What I’m building
          </p>
          <div className="mt-2 flex items-center gap-2.5">
            {/* Static export serves this as-is, so next/image adds nothing. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/vector-icon.png"
              alt=""
              width={28}
              height={28}
              className="size-7"
            />
            <span className="text-xl font-semibold">Vector</span>
            <span aria-hidden="true" className="text-muted ml-auto">
              ↗
            </span>
          </div>
          <p className="text-muted mt-1">
            An integrated engineering environment for working with coding
            agents.
          </p>
        </a>

        <Section title="Work with me" id="contact">
          <p>
            I help teams improve UX quality, frontend architecture, and{' '}
            <span className="whitespace-nowrap">AI-powered</span> engineering
            workflows.
          </p>
          <p className="mt-3">
            Have something in mind I can help with?{' '}
            <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link>
          </p>
          <div className="mt-4">
            <ContactForm />
          </div>
        </Section>
      </main>
    </div>
  );
}

type SectionProps = {
  title: string;
  id?: string;
  children: ReactNode;
};

function Section({title, id, children}: SectionProps) {
  return (
    <section id={id} className="mt-10 scroll-mt-6 sm:mt-12">
      <h2 className="mb-2 text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}
