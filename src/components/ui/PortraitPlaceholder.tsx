import React from 'react';
import { Monogram } from './Logo';
import styles from './PortraitPlaceholder.module.css';

/**
 * Leadership portrait frame. Stays a drawn placeholder until a real,
 * consented photograph is supplied — never a stock face.
 */
export function PortraitPlaceholder({ id, name, role }: { id: string; name: string; role: string }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.frame} role="img" aria-label={`Portrait ${id}, ${role}, to be photographed`}>
        <span className={styles.cross} aria-hidden="true" />
        <Monogram height={40} className={styles.monogram} strokeWidth={8} />
        <span className={`t-mono ${styles.label}`}>Portrait {id} · to be photographed</span>
      </div>
      <div className={styles.meta}>
        <span className={styles.name}>{name}</span>
        <span className={styles.role}>{role}</span>
      </div>
    </div>
  );
}
