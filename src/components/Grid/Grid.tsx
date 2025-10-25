import type { PropsWithChildren } from 'react';
import './Grid.css';

export interface ColumnProps extends PropsWithChildren {
  span?: number;
  sm?: number;
  md?: number;
  lg?: number;
}

export function Grid({ children }: PropsWithChildren) {
  return <div className="cds-grid">{children}</div>;
}

export function Row({ children }: PropsWithChildren) {
  return <div className="cds-grid__row">{children}</div>;
}

export function Column({ children, span = 4, sm, md, lg }: ColumnProps) {
  const classNames = ['cds-grid__column', `cds-grid__column--span-${span}`];
  if (sm) classNames.push(`cds-grid__column--sm-${sm}`);
  if (md) classNames.push(`cds-grid__column--md-${md}`);
  if (lg) classNames.push(`cds-grid__column--lg-${lg}`);

  return <div className={classNames.join(' ')}>{children}</div>;
}
