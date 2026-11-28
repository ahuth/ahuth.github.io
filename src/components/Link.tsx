import clsx from 'clsx';
import type {ComponentProps} from 'react';

type Props = ComponentProps<'a'>;

export default function Link({className, ...props}: Props) {
  return (
    <a
      className={clsx(
        'text-accent visited:text-visited hover:text-accent-hover underline decoration-1 underline-offset-[0.2em] transition-colors',
        className,
      )}
      {...props}
    />
  );
}
