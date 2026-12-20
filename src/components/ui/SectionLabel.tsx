'use client';

import React from 'react';
import { Rule } from '@/components/motion/Reveal';
import styles from './SectionLabel.module.css';

/** Editorial section marker: italic numeral, label, drawn hairline. */
export function SectionLabel({
  num,
  label,
  className,
  rule = true,
}: {
  num: string;
  label: string;
  className?: string;
  rule?: boolean;
}) {
  return (
    <div className={`${styles.label} ${className ?? ''}`.trim()}>
      <div className={styles.row}>
        <span className={`t-num ${styles.num}`}>{num}</span>
        <span className="t-meta">{label}</span>
      </div>
      {rule ? <Rule className={styles.rule} /> : null}
    </div>
  );
}
