import clsx from 'clsx';
import type {ComponentProps} from 'react';

const colors = [
  'text-cyan-300',
  'text-sky-300',
  'text-blue-300',
  'text-indigo-300',
  'text-violet-300',
  'text-purple-300',
  'text-fuchsia-300',
  'text-pink-300',
  'text-rose-300',
  'text-red-300',
  'text-orange-300',
  'text-amber-300',
  'text-yellow-300',
  'text-lime-300',
  'text-green-300',
  'text-emerald-300',
  'text-teal-300',
];

// A stable color per URL, so a link's color never depends on render order.
function colorFor(href: string = '') {
  let hash = 0;
  for (const char of href) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }
  return colors[hash % colors.length];
}

type Props = ComponentProps<'a'>;

export default function Link({children, className, ...props}: Props) {
  return (
    <a
      className={clsx(
        colorFor(props.href),
        'underline decoration-1 underline-offset-[0.18em] hover:decoration-2',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
