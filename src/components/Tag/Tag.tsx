import type { PropsWithChildren } from 'react';
import { clsx } from 'clsx';
import './Tag.css';

type TagType = 'gray' | 'blue' | 'green' | 'red' | 'magenta';

export interface TagProps extends PropsWithChildren {
  type?: TagType;
  filter?: boolean;
  onClose?: () => void;
}

export function Tag({ type = 'gray', filter = false, onClose, children }: TagProps) {
  return (
    <span className={clsx('cds-tag', `cds-tag--${type}`)}>
      <span className="cds-tag__label">{children}</span>
      {filter && (
        <button
          type="button"
          className="cds-tag__close cds-focus-visible"
          aria-label="Remove tag"
          onClick={onClose}
        >
          ×
        </button>
      )}
    </span>
  );
}
