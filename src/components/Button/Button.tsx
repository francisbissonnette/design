import { forwardRef } from 'react';
import { clsx } from 'clsx';
import './Button.css';

type ButtonKind = 'primary' | 'secondary' | 'ghost' | 'danger';

type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style inspired by Carbon button kinds. */
  kind?: ButtonKind;
  /** Density of the control. */
  size?: ButtonSize;
  /** When true the button takes the full width of its container. */
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { kind = 'primary', size = 'md', fullWidth = false, className, children, ...rest },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={clsx('cds-button', `cds-button--${kind}`, `cds-button--${size}`, className, {
          'cds-button--full-width': fullWidth
        })}
        {...rest}
      >
        <span className="cds-button__label">{children}</span>
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
