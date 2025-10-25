import type { PropsWithChildren, ReactNode } from 'react';
import './Card.css';

export interface CardProps extends PropsWithChildren {
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  elevated?: boolean;
}

export function Card({ title, subtitle, actions, elevated = true, children }: CardProps) {
  return (
    <article className={`cds-card${elevated ? ' cds-card--elevated' : ''}`}>
      {(title || subtitle || actions) && (
        <header className="cds-card__header">
          <div className="cds-card__heading">
            {title && <h3 className="cds-card__title">{title}</h3>}
            {subtitle && <p className="cds-card__subtitle">{subtitle}</p>}
          </div>
          {actions && <div className="cds-card__actions">{actions}</div>}
        </header>
      )}
      <div className="cds-card__content">{children}</div>
    </article>
  );
}
