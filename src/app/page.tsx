import {Permanent_Marker} from 'next/font/google';
import clsx from 'clsx';
import Link from '@/components/Link';

const permMark = Permanent_Marker({weight: '400', subsets: ['latin']});

const projects = [
  {
    name: 'Raycasting in React',
    href: 'https://ahuth.github.io/raycast/',
    description: 'a first-person 3D view drawn with raycasting.',
  },
  {
    name: 'Conway’s Game of Life (typescript)',
    href: 'https://ahuth.github.io/conway4/',
    description: 'the classic cellular automaton in plain TypeScript.',
  },
  {
    name: 'Conway’s Game of Life (wasm)',
    href: 'https://ahuth.github.io/conway5/',
    description: 'the same simulation, with the core in WebAssembly.',
  },
  {
    name: 'Checkbox Life',
    href: 'https://ahuth.github.io/checkbox-life/',
    description: 'Game of Life played on a grid of checkboxes.',
  },
  {
    name: 'Tetris',
    href: 'https://ahuth.github.io/tetris/',
    description: 'the game, in the browser.',
  },
  {
    name: 'Raytracer',
    href: 'https://github.com/ahuth/raytrace2/',
    description: 'built by following Ray Tracing in One Weekend.',
  },
  {
    name: 'Elementary cellular automata',
    href: 'https://ahuth.github.io/automata',
    description: 'one-dimensional automata, row by row.',
  },
  {
    name: 'Stack machine',
    href: 'https://ahuth.github.io/stack-machine',
    description: 'a small stack-based virtual machine.',
  },
  {
    name: 'Flappy Flap 2',
    href: 'https://ahuth.github.io/flappy-flap-2',
    description: 'a Flappy Bird-style game.',
  },
];

export default function Home() {
  return (
    <main className="space-y-8">
      <header className="space-y-3">
        <h1 className={clsx('text-5xl', permMark.className)}>Andrew Huth</h1>
        <h2 className="sr-only">Now</h2>
        <p>
          Building accessibility and UX quality into the engineering process,
          especially when agents are writing the code.
        </p>
        <p>
          Currently at <Link href="https://k-id.com">k-ID</Link>. Previously{' '}
          <Link href="https://chanzuckerberg.com">CZI</Link>,{' '}
          <Link href="https://www.airbnb.com">Airbnb</Link>, and{' '}
          <Link href="https://www.kantata.com">Mavenlink</Link>.
        </p>
      </header>
      <section>
        <h2 className="sr-only">Links</h2>
        <ul className="flex flex-wrap items-baseline gap-x-5">
          <li>
            <Link
              href="https://www.youtube.com/@AndrewHuth"
              className="inline-block py-1"
            >
              YouTube
            </Link>
          </li>
          <li>
            <Link
              href="https://andrewhuth.substack.com"
              className="inline-block py-1"
            >
              Writing
            </Link>
          </li>
          <li>
            <Link href="https://github.com/ahuth" className="inline-block py-1">
              Code
            </Link>
          </li>
          <li>
            <Link
              href="https://www.linkedin.com/in/andrewhuth2"
              className="inline-block py-1"
            >
              LinkedIn
            </Link>
          </li>
          <li>
            <Link href="mailto:ahuth@huth.me" className="inline-block py-1">
              Email
            </Link>
          </li>
        </ul>
      </section>
      <section>
        <h2 className="font-semibold">Side projects</h2>
        <ul className="mt-2 list-outside list-disc space-y-1 pl-6 marker:text-[#8a8a8a]">
          {projects.map((project) => (
            <li key={project.href}>
              <Link href={project.href}>{project.name}</Link>:{' '}
              {project.description}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
