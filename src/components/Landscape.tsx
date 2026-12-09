import type {CSSProperties} from 'react';

// Sample a height field one ridge at a time, painting distant ridges first.
function height(x: number, z: number) {
  const peak = (center: number, depth: number, width: number) =>
    Math.exp(-((x - center) ** 2 / width + (z - depth) ** 2 / 0.13));
  const peaks =
    64 * peak(142, 0.33, 800) +
    40 * peak(193, 0.41, 770) +
    29 * peak(72, 0.55, 640);
  return (
    peaks * (0.91 + 0.09 * Math.sin(x / 5 + z * 9)) +
    4 * Math.sin(x / 18 + z * 5)
  );
}

export default function Landscape() {
  return (
    <svg
      className="landscape"
      viewBox="0 0 264 126"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="sun-lines"
          width="1"
          height="3"
          patternUnits="userSpaceOnUse"
        >
          <rect width="1" height="2" fill="#ef986c" />
        </pattern>
        <radialGradient id="edge" cx=".53" cy=".56" r=".55">
          <stop offset="55%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </radialGradient>
        <mask id="vignette">
          <rect width="264" height="126" fill="url(#edge)" />
        </mask>
      </defs>
      <circle cx="176" cy="34" r="22" fill="url(#sun-lines)" />
      <g mask="url(#vignette)">
        {Array.from({length: 31}, (_, row) => {
          const depth = row / 30;
          const samples = Array.from({length: 67}, (_, i) => {
            const x = i * 4;
            return {x, y: 71 + 53 * depth - height(x, depth)};
          });
          function contour(phase: number, amplitude: number) {
            const points = samples.map(({x, y}) => {
              const wave = Math.sin(x / 24 - depth * 4 - phase);
              return x + ',' + (y + amplitude * wave).toFixed(1);
            });
            return 'M' + points.join(' L') + ' L264,130 L0,130 Z';
          }
          const frames = Object.fromEntries(
            Array.from({length: 4}, (_, i) => [
              '--ridge-' + i,
              `path("${contour((i * Math.PI) / 2, 5)}")`,
            ]),
          );
          return (
            <path
              key={row}
              className="landscape-ridge"
              d={contour(0, 0)}
              style={frames as CSSProperties}
              fill="var(--paper)"
              stroke="currentColor"
              strokeWidth=".85"
            />
          );
        })}
      </g>
    </svg>
  );
}
