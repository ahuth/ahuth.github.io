type Project = {
  name: string;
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
    href: 'https://ahuth.github.io/raycast/',
    description: 'A first-person 3D view drawn with raycasting.',
    image: {
      src: '/projects/raycast.png',
      alt: 'Screenshot of the 3D raycasting view and minimap',
    },
  },
  {
    name: 'Conway’s Game of Life (TypeScript)',
    href: 'https://ahuth.github.io/conway4/',
    description: 'The classic cellular automaton in plain TypeScript.',
  },
  {
    name: 'Conway’s Game of Life (Wasm)',
    href: 'https://ahuth.github.io/conway5/',
    description: 'The same simulation, with the core in WebAssembly.',
  },
  {
    name: 'Checkbox Life',
    href: 'https://ahuth.github.io/checkbox-life/',
    description: 'Game of Life played on a grid of checkboxes.',
    image: {
      src: '/projects/checkbox-life.png',
      alt: 'Screenshot of Checkbox Life showing a grid of checkboxes',
    },
  },
  {
    name: 'Tetris',
    href: 'https://ahuth.github.io/tetris/',
    description: 'The game, in the browser.',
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
    image: {
      src: '/projects/automata.png',
      alt: 'Screenshot of Rule 30 elementary cellular automaton',
    },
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
        <h1>Andrew Huth</h1>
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
              <a href={href}>
                {name}
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="projects">
        <h2 id="projects">Side projects</h2>
        <ul className="projects">
          {projects.map(({href, name, description, image}) => (
            <li key={href}>
              <a className="project-link" href={href}>
                <span className="project-body">
                  <span className="project-title">
                    {name}
                    <span className="arrow" aria-hidden="true">
                      ↗
                    </span>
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
