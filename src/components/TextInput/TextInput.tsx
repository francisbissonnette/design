import { forwardRef } from 'react';
import { clsx } from 'clsx';
import './TextInput.css';

export interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  invalidText?: string;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ id, label, helperText, invalidText, className, ...rest }, ref) => {
    const inputId = id ?? rest.name ?? `cds-input-${Math.random().toString(36).slice(2, 9)}`;
    const isInvalid = Boolean(invalidText || rest['aria-invalid']);

    return (
      <div className={clsx('cds-text-input', className)}>
        <label className="cds-text-input__label" htmlFor={inputId}>
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={clsx('cds-text-input__field', { 'cds-text-input__field--invalid': isInvalid })}
          aria-invalid={isInvalid}
          {...rest}
        />
        {helperText && !isInvalid && <p className="cds-text-input__helper">{helperText}</p>}
        {isInvalid && invalidText && <p className="cds-text-input__invalid">{invalidText}</p>}
      </div>
    );
  }
);

TextInput.displayName = 'TextInput';
