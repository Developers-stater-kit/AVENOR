import React from 'react';
import { Monogram } from './Logo';
import styles from './PortraitPlaceholder.module.css';

interface PortraitPlaceholderProps {
  id: string;
  name: string;
  role: string;
  surface?: 'light' | 'dark';
}

/**
 * Founder / leadership portrait placeholder frame (V2-08 / V2-11).
 * Real portraits will be swapped in once provided.
 */
export function PortraitPlaceholder({
  id,
  name,
  role,
  surface = 'dark',
}: PortraitPlaceholderProps) {
  return (
    <div className={`${styles.wrapper} ${surface === 'dark' ? styles.dark : styles.light}`}>
      <div className={styles.frame} role="img" aria-label={`Portrait ${id}, ${role}, to be photographed`}>
        <Monogram height={44} className={styles.monogram} />
        <span className={styles.label}>Portrait {id} · to be photographed</span>
      </div>
      <div className={styles.meta}>
        <span className={styles.name}>{name}</span>
        <span className={styles.role}>{role}</span>
      </div>
    </div>
  );
}
