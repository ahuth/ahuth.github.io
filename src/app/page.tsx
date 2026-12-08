import {Permanent_Marker} from 'next/font/google';
import clsx from 'clsx';
import Link from '@/components/Link';

const permMark = Permanent_Marker({weight: '400', subsets: ['latin']});

export default function Home() {
  return (
    <>
      <header className="space-y-5">
        <h1 className={clsx('text-5xl', permMark.className)}>Andrew Huth</h1>
        <div className="space-y-2">
          <h2 className="text-sm tracking-widest text-zinc-400 uppercase">
            Now
          </h2>
          <p className="text-2xl/snug">
            Building accessibility and UX quality into the engineering process,
            especially when agents are writing the code.
          </p>
        </div>
      </header>
      <main className="space-y-10 pt-8">
        <section>
          <h2 className="sr-only">Links</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <Link href="https://www.youtube.com/@AndrewHuth">YouTube</Link>
            </li>
            <li>
              <Link href="https://andrewhuth.substack.com">Writing</Link>
            </li>
            <li>
              <Link href="https://github.com/ahuth">Code</Link>
            </li>
            <li>
              <Link href="https://www.linkedin.com/in/andrewhuth2">
                LinkedIn
              </Link>
            </li>
            <li>
              <Link href="mailto:ahuth@huth.me">Email</Link>
            </li>
          </ul>
        </section>
        <section className="space-y-3">
          <h2 className="text-sm tracking-widest text-zinc-400 uppercase">
            Side projects
          </h2>
          <ul className="list-inside list-disc">
            <li>
              <Link href="https://dailydone.work">Daily Done</Link>
            </li>
            <li>
              <Link href="https://ahuth.github.io/raycast/">
                Raycasting in React
              </Link>
            </li>
            <li>
              <Link href="https://ahuth.github.io/conway4/">
                Conway's Game of Life (typescript)
              </Link>
            </li>
            <li>
              <Link href="https://ahuth.github.io/conway5/">
                Conway's Game of Life (wasm)
              </Link>
            </li>
            <li>
              <Link href="https://ahuth.github.io/checkbox-life/">
                Checkbox Life
              </Link>
            </li>
            <li>
              <Link href="https://ahuth.github.io/tetris/">Tetris</Link>
            </li>
            <li>
              <Link href="https://github.com/ahuth/raytrace2/">Raytracer</Link>
            </li>
            <li>
              <Link href="https://ahuth.github.io/automata">
                Elementary cellular automata
              </Link>
            </li>
            <li>
              <Link href="https://ahuth.github.io/stack-machine">
                Stack machine
              </Link>
            </li>
            <li>
              <Link href="https://ahuth.github.io/flappy-flap-2">
                Flappy Flap 2
              </Link>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
