import {Permanent_Marker} from 'next/font/google';

const signature = Permanent_Marker({weight: '400', subsets: ['latin']});

type Project = {
  name: string;
  year: number;
  href: string;
  description: string;
  image?: {
    src: string;
    alt: string;
  };
};

const projects: Project[] = [
  {
    name: 'Raycasting in React',
    year: 2017,
    href: 'https://ahuth.github.io/raycast/',
    description: 'A first-person 3D view drawn with raycasting.',
    image: {
      src: '/projects/raycast.png',
      alt: 'Screenshot of the 3D raycasting view and minimap',
    },
  },
  {
    name: 'Tetris',
    year: 2019,
    href: 'https://ahuth.github.io/tetris/',
    description: 'The game, in the browser.',
    image: {
      src: '/projects/tetris.png',
      alt: 'Screenshot of Tetris in the browser',
    },
  },
  {
    name: 'Conway’s Game of Life (TypeScript)',
    year: 2021,
    href: 'https://ahuth.github.io/conway4/',
    description: 'The classic cellular automaton in plain TypeScript.',
    image: {
      src: '/projects/conway4.png',
      alt: 'Screenshot of Conway’s Game of Life in TypeScript',
    },
  },
  {
    name: 'Conway’s Game of Life (Wasm)',
    year: 2023,
    href: 'https://ahuth.github.io/conway5/',
    description: 'The same simulation, with the core in WebAssembly.',
    image: {
      src: '/projects/conway5.png',
      alt: 'Screenshot of Conway’s Game of Life in WebAssembly',
    },
  },
  {
    name: 'Checkbox Life',
    year: 2024,
    href: 'https://ahuth.github.io/checkbox-life/',
    description: 'Game of Life played on a grid of checkboxes.',
    image: {
      src: '/projects/checkbox-life.png',
      alt: 'Screenshot of Checkbox Life showing a grid of checkboxes',
    },
  },
  {
    name: 'Spacedive',
    year: 2026,
    href: 'https://huth.me/spacedive',
    description:
      'Skydive from orbit, dodge the Moon, and parachute onto a patch of Earth you picked from space.',
    image: {
      src: '/projects/spacedive.png',
      alt: 'Spacedive at sunrise over Japan, with the Moon ahead',
    },
  },
  {
    name: 'Quiet Ascent (DEMO)',
    year: 2026,
    href: 'https://huth.me/quiet-ascent/',
    description: 'A chill 3D platformer focused on exploration.',
    image: {
      src: '/projects/quiet-ascent.png',
      alt: 'Ada overlooking a wooded valley with a radio tower and a snowcapped mountain',
    },
  },
];

const profiles = [
  ['YouTube', 'https://www.youtube.com/@AndrewHuth'],
  ['Writing', 'https://andrewhuth.substack.com'],
  ['Code', 'https://github.com/ahuth'],
  ['LinkedIn', 'https://www.linkedin.com/in/andrewhuth2'],
  ['Email', 'mailto:ahuth@huth.me'],
] as const;

export default function Home() {
  return (
    <main>
      <header>
        <h1 className={signature.className}>Andrew Huth</h1>
        <p className="intro">
          Building accessibility and UX quality into the engineering process,
          especially when agents are writing the code.
        </p>
        <p className="work">
          Currently at{' '}
          <a className="inline-link" href="https://k-id.com">
            k-ID
          </a>
          . Previously{' '}
          <a className="inline-link" href="https://chanzuckerberg.com">
            CZI
          </a>
          ,{' '}
          <a className="inline-link" href="https://www.airbnb.com">
            Airbnb
          </a>
          , and{' '}
          <a className="inline-link" href="https://www.kantata.com">
            Mavenlink
          </a>
          .
        </p>
      </header>

      <nav aria-label="Links and contact">
        <ul>
          {profiles.map(([name, href]) => (
            <li key={href}>
              <a href={href}>{name}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="projects">
        <h2 id="projects">Side projects</h2>
        <ul className="projects">
          {projects.map(({href, name, year, description, image}) => (
            <li key={href}>
              <a className="project-link" href={href}>
                <span className="project-body">
                  <span className="project-header">
                    <span className="project-title">{name}</span>
                    <time className="project-year" dateTime={String(year)}>
                      {year}
                    </time>
                  </span>
                  <span className="description">{description}</span>
                </span>
                {image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="project-thumb"
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
