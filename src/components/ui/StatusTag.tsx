import React from 'react';
import type { DevelopmentStatus } from '@/utils/data-content';
import styles from './StatusTag.module.css';

/**
 * Status mark. Filled square = built (completed / ready);
 * half square = on site; outline = on paper (planning / launching).
 */
export function StatusTag({
  status,
  label,
  className = '',
}: {
  status: DevelopmentStatus;
  label: string;
  className?: string;
}) {
  const kind =
    status === 'completed' || status === 'ready'
      ? styles.built
      : status === 'under-construction'
        ? styles.site
        : styles.paper;
  return (
    <span className={`${styles.tag} ${className}`.trim()}>
      <span className={`${styles.mark} ${kind}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
