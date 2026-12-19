import React from 'react';
import styles from './Layout.module.css';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className = '' }: ContainerProps) {
  return <div className={`${styles.container} ${className}`.trim()}>{children}</div>;
}

export function Grid({ children, className = '' }: ContainerProps) {
  return <div className={`${styles.grid} ${className}`.trim()}>{children}</div>;
}

interface DatumProps {
  num: string;
  label: string;
  surface?: 'light' | 'dark';
  className?: string;
}

export function Datum({ num, label, surface = 'light', className = '' }: DatumProps) {
  return (
    <div
      className={`${styles.datum} ${surface === 'dark' ? styles.datumDark : ''} ${className}`.trim()}
    >
      <div className={styles.datumInner}>
        <span className={styles.datumNum}>{num}</span>
        <span className={styles.datumLabel}>{label}</span>
      </div>
    </div>
  );
}
