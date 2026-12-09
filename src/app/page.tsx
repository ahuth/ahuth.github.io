import {Permanent_Marker} from 'next/font/google';
import Landscape from '@/components/Landscape';

const signature = Permanent_Marker({weight: '400', subsets: ['latin']});

const projects = [
  {
    pixels:
      '11111000 10001110 10100010 10111010 10111010 10100010 10001110 11111000',
    name: 'Raycasting in React',
    href: 'https://ahuth.github.io/raycast/',
    description: 'a first-person 3D view drawn with raycasting.',
  },
  {
    pixels:
      '00000000 00100000 00010000 01110000 00000000 00000000 00000000 00000000',
    name: 'Conway’s Game of Life (TypeScript)',
    href: 'https://ahuth.github.io/conway4/',
    description: 'the classic cellular automaton in plain TypeScript.',
  },
  {
    pixels:
      '00000000 00000000 01110000 00111000 00000000 00000000 00000000 00000000',
    name: 'Conway’s Game of Life (Wasm)',
    href: 'https://ahuth.github.io/conway5/',
    description: 'the same simulation, with the core in WebAssembly.',
  },
  {
    pixels:
      '11100111 10100101 11100111 00000000 00000000 11100111 10100101 11100111',
    name: 'Checkbox Life',
    href: 'https://ahuth.github.io/checkbox-life/',
    description: 'Game of Life played on a grid of checkboxes.',
  },
  {
    pixels:
      '00011000 00011000 00000000 00000000 00000110 00111110 11110111 11110111',
    name: 'Tetris',
    href: 'https://ahuth.github.io/tetris/',
    description: 'the game, in the browser.',
  },
  {
    pixels:
      '00111100 01111110 11111011 11110101 11101011 11010101 01101010 00111100',
    name: 'Raytracer',
    href: 'https://github.com/ahuth/raytrace2/',
    description: 'built by following Ray Tracing in One Weekend.',
  },
  {
    pixels:
      '00010000 00101000 01000100 10101010 00000001 00000010 00000101 00001000',
    name: 'Elementary cellular automata',
    href: 'https://ahuth.github.io/automata',
    description: 'one-dimensional automata, row by row.',
  },
  {
    pixels:
      '00000000 00111100 01111110 00000000 01111110 00000000 01111110 00000000',
    name: 'Stack machine',
    href: 'https://ahuth.github.io/stack-machine',
    description: 'a small stack-based virtual machine.',
  },
  {
    pixels:
      '00011100 00110110 00111111 11111100 01111000 00110000 00000000 00000000',
    name: 'Flappy Flap 2',
    href: 'https://ahuth.github.io/flappy-flap-2',
    description: 'a Flappy Bird-style game.',
  },
];

const profiles = [
  ['YouTube', 'https://www.youtube.com/@AndrewHuth'],
  ['Writing', 'https://andrewhuth.substack.com'],
  ['Code', 'https://github.com/ahuth'],
  ['LinkedIn', 'https://www.linkedin.com/in/andrewhuth2'],
  ['Email', 'mailto:ahuth@huth.me'],
];

export default function Home() {
  return (
    <main>
      <header>
        <div className="masthead">
          <h1 className={signature.className}>Andrew Huth</h1>
          <Landscape />
        </div>
        <p className="intro">
          Building accessibility and UX quality into the engineering process,
          especially when agents are writing the code.
        </p>
        <p className="work">
          Currently at <a href="https://k-id.com">k-ID</a>. Previously{' '}
          <a href="https://chanzuckerberg.com">CZI</a>,{' '}
          <a href="https://www.airbnb.com">Airbnb</a>, and{' '}
          <a href="https://www.kantata.com">Mavenlink</a>.
        </p>
      </header>
      <nav aria-label="Links and contact">
        <ul>
          {profiles.map(([name, href]) => (
            <li key={href}>
              <a href={href}>
                {name} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <section aria-labelledby="projects">
        <h2 id="projects">Side projects</h2>
        <ul className="projects">
          {projects.map(({href, name, description, pixels}) => (
            <li key={href}>
              <a href={href}>
                <svg
                  aria-hidden="true"
                  className="project-mark"
                  viewBox="-2 -2 12 12"
                >
                  {pixels
                    .split(' ')
                    .map((row, y) =>
                      Array.from(
                        row,
                        (pixel, x) =>
                          pixel === '1' && (
                            <rect
                              key={x + ',' + y}
                              x={x}
                              y={y}
                              width=".88"
                              height=".88"
                            />
                          ),
                      ),
                    )}
                </svg>
                <span className="project-name">{name}</span>
                <span className="description">
                  {description[0].toUpperCase() + description.slice(1)}
                </span>
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
