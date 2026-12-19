'use client';

import React from 'react';
import { m } from 'motion/react';
import styles from '@/components/layout/Layout.module.css';

const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface DatumRevealProps {
  num: string;
  label: string;
  surface?: 'light' | 'dark';
  className?: string;
}

/**
 * Animated datum opening rule (reverses cleanly on scroll up and down).
 */
export function DatumReveal({ num, label, surface = 'light', className = '' }: DatumRevealProps) {
  return (
    <div
      className={`${styles.datum} ${surface === 'dark' ? styles.datumDark : ''} ${className}`.trim()}
      style={{ borderTopColor: 'transparent', position: 'relative' }}
    >
      <m.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.7, ease: SETTLE }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          transformOrigin: 'left center',
          willChange: 'transform',
          backgroundColor: surface === 'dark' ? 'var(--color-porcelain)' : 'var(--color-carbon)',
        }}
      />
      <m.div
        className={styles.datumInner}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.45, delay: 0.12, ease: SETTLE }}
        style={{ willChange: 'transform, opacity' }}
      >
        <span className={styles.datumNum}>{num}</span>
        <span className={styles.datumLabel}>{label}</span>
      </m.div>
    </div>
  );
}

interface LineRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Masked upward typography line reveal (smoothly reverses on scroll out).
 */
export function LineReveal({ children, delay = 0, className = '' }: LineRevealProps) {
  return (
    <span className={`mask-line ${className}`.trim()}>
      <m.span
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: false, amount: 0.08 }}
        transition={{ duration: 0.78, delay, ease: SETTLE }}
        style={{ willChange: 'transform, opacity' }}
      >
        {children}
      </m.span>
    </span>
  );
}

interface FadeRiseProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Clean vertical rise entrance (reverses smoothly when scrolling back up).
 */
export function FadeRise({ children, delay = 0, y = 32, className = '' }: FadeRiseProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.08 }}
      transition={{ duration: 0.65, delay, ease: SETTLE }}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </m.div>
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  amount?: number;
  delay?: number;
}

/**
 * Reversible architectural image reveal: subtle lift + scale settle without ever
 * leaving an image blank/hidden in the viewport.
 */
export function ImageReveal({
  children,
  className = '',
  amount = 0.1,
  delay = 0,
}: ImageRevealProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0.25, y: 36, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount }}
      transition={{ duration: 0.85, delay, ease: SETTLE }}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </m.div>
  );
}
