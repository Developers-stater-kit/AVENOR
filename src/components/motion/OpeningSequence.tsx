'use client';

import React, { useEffect, useState } from 'react';
import { m, AnimatePresence } from 'motion/react';
import { useAppReducedMotion } from './MotionProvider';
import styles from './OpeningSequence.module.css';

const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const STORAGE_KEY = 'avenor-opened';

/**
 * Crisp once-per-session monogram entrance overlay with an architectural datum rule.
 * Skipped on phones and under prefers-reduced-motion. Pointer events drop at 780ms.
 */
export function OpeningSequence() {
  const reduced = useAppReducedMotion();
  const [visible, setVisible] = useState(false);
  const [passThrough, setPassThrough] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (typeof window === 'undefined') return;
    if (window.innerWidth < 768) return;
    if (window.sessionStorage.getItem(STORAGE_KEY)) return;

    window.sessionStorage.setItem(STORAGE_KEY, '1');
    setVisible(true);

    const ptTimer = window.setTimeout(() => setPassThrough(true), 780);
    const hideTimer = window.setTimeout(() => setVisible(false), 1140);

    return () => {
      window.clearTimeout(ptTimer);
      window.clearTimeout(hideTimer);
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible ? (
        <m.div
          className={`${styles.overlay} ${passThrough ? styles.passThrough : ''}`.trim()}
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: passThrough ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.36, ease: SETTLE }}
        >
          {/* Architectural datum line drawing from center behind monogram */}
          <m.span
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '50%',
              height: '1px',
              backgroundColor: 'var(--color-travertine)',
              transformOrigin: 'center center',
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: passThrough ? 1 : 0.72, opacity: passThrough ? 0 : 1 }}
            transition={{ duration: 0.55, ease: SETTLE }}
          />
          <m.svg
            className={styles.monogram}
            viewBox="-8 -10 118 120"
            fill="none"
            stroke="currentColor"
            strokeWidth={10}
            strokeLinecap="square"
            strokeLinejoin="miter"
            strokeMiterlimit={10}
            style={{ position: 'relative', backgroundColor: 'var(--color-porcelain)', padding: 12 }}
            animate={passThrough ? { scale: 0.45, y: -220, opacity: 0 } : { scale: 1, y: 0, opacity: 1 }}
            transition={{ duration: 0.36, ease: SETTLE }}
          >
            <m.path
              d="M0,100 L34,0 L68,100"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.34, ease: SETTLE }}
            />
            <m.path
              d="M68,100 L102,0"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.34, delay: 0.28, ease: SETTLE }}
            />
            <m.line
              x1="13"
              y1="64"
              x2="55"
              y2="64"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.14, delay: 0.62, ease: SETTLE }}
            />
          </m.svg>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
