import {Permanent_Marker} from 'next/font/google';
import clsx from 'clsx';
import Link from '@/components/Link';

const permMark = Permanent_Marker({weight: '400', subsets: ['latin']});

const projects = [
  {
    name: 'Raycasting in React',
    href: 'https://ahuth.github.io/raycast/',
    description: 'A first-person 3D view drawn with raycasting.',
  },
  {
    name: 'Conway’s Game of Life (typescript)',
    href: 'https://ahuth.github.io/conway4/',
    description: 'The classic cellular automaton in plain TypeScript.',
  },
  {
    name: 'Conway’s Game of Life (wasm)',
    href: 'https://ahuth.github.io/conway5/',
    description: 'The same simulation, with the core in WebAssembly.',
  },
  {
    name: 'Checkbox Life',
    href: 'https://ahuth.github.io/checkbox-life/',
    description: 'Game of Life played on a grid of checkboxes.',
  },
  {
    name: 'Tetris',
    href: 'https://ahuth.github.io/tetris/',
    description: 'Tetris in the browser.',
  },
  {
    name: 'Raytracer',
    href: 'https://github.com/ahuth/raytrace2/',
    description: 'Built by following Ray Tracing in One Weekend.',
  },
  {
    name: 'Elementary cellular automata',
    href: 'https://ahuth.github.io/automata',
    description: 'One-dimensional automata, row by row.',
  },
  {
    name: 'Stack machine',
    href: 'https://ahuth.github.io/stack-machine',
    description: 'A small stack-based virtual machine.',
  },
  {
    name: 'Flappy Flap 2',
    href: 'https://ahuth.github.io/flappy-flap-2',
    description: 'A Flappy Bird-style game.',
  },
];

export default function Home() {
  return (
    <main className="space-y-10">
      <header className="max-w-[38rem]">
        <h1 className={clsx('text-5xl', permMark.className)}>Andrew Huth</h1>
        <h2 className="text-muted mt-5 text-sm tracking-widest uppercase">
          Now
        </h2>
        <p className="mt-2 text-2xl/snug">
          Building accessibility and UX quality into the engineering process,
          especially when agents are writing the code.
        </p>
        <p className="text-muted mt-3">
          Currently at <Link href="https://k-id.com">k-ID</Link>. Previously{' '}
          <Link href="https://chanzuckerberg.com">
            Chan Zuckerberg Initiative
          </Link>
          , <Link href="https://www.airbnb.com">Airbnb</Link>, and{' '}
          <Link href="https://www.kantata.com">Mavenlink</Link>.
        </p>
      </header>
      <section>
        <h2 className="sr-only">Links</h2>
        <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
          <li>
            <Link
              href="https://www.youtube.com/@AndrewHuth"
              className="text-accent inline-block py-1 text-lg font-semibold decoration-2"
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
        <h2 className="text-muted text-sm tracking-widest uppercase">
          Side projects
        </h2>
        <ul className="mt-3">
          {projects.map((project) => (
            <li
              key={project.href}
              className="grid gap-y-1 py-2 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-x-6"
            >
              <Link
                href={project.href}
                className="justify-self-start text-lg/6 font-medium"
              >
                {project.name}
              </Link>
              <p className="text-muted">{project.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
