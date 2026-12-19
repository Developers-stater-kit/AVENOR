import React from 'react';
import type { DevelopmentStatus } from '@/utils/data-content';
import styles from './StatusTag.module.css';

interface StatusTagProps {
  status: DevelopmentStatus;
  label: string;
  surface?: 'light' | 'dark';
  className?: string;
}

export function StatusTag({
  status,
  label,
  surface = 'light',
  className = '',
}: StatusTagProps) {
  let sqClass = styles.sqPlanningLight;

  if (status === 'under-construction') {
    sqClass = surface === 'dark' ? styles.sqConstructionDark : styles.sqConstructionLight;
  } else if (status === 'ready' || status === 'completed') {
    sqClass = styles.sqBronze;
  } else {
    sqClass = surface === 'dark' ? styles.sqPlanningDark : styles.sqPlanningLight;
  }

  return (
    <span
      className={`${styles.tag} ${surface === 'dark' ? styles.dark : styles.light} ${className}`.trim()}
    >
      <span className={`${styles.square} ${sqClass}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
