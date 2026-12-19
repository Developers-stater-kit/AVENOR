'use client';

import React, { useEffect, useState } from 'react';
import { m, AnimatePresence } from 'motion/react';
import styles from './OpeningSequence.module.css';

const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const STORAGE_KEY = 'avenor-opened';

/**
 * Crisp once-per-session monogram entrance overlay.
 * Completes rapidly and disables pointer events so the Hero stays immediately responsive.
 */
export function OpeningSequence() {
  const [visible, setVisible] = useState(false);
  const [passThrough, setPassThrough] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.innerWidth < 768) return;
    if (window.sessionStorage.getItem(STORAGE_KEY)) return;

    window.sessionStorage.setItem(STORAGE_KEY, '1');
    setVisible(true);

    const ptTimer = window.setTimeout(() => setPassThrough(true), 820);
    const hideTimer = window.setTimeout(() => setVisible(false), 1180);

    return () => {
      window.clearTimeout(ptTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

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
          <m.svg
            className={styles.monogram}
            viewBox="-8 -10 118 120"
            fill="none"
            stroke="currentColor"
            strokeWidth={10}
            strokeLinecap="square"
            strokeLinejoin="miter"
            strokeMiterlimit={10}
            animate={passThrough ? { scale: 0.45, y: -220, opacity: 0 } : { scale: 1, y: 0, opacity: 1 }}
            transition={{ duration: 0.36, ease: SETTLE }}
          >
            <m.path
              d="M0,100 L34,0 L68,100"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, ease: SETTLE }}
            />
            <m.path
              d="M68,100 L102,0"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay: 0.3, ease: SETTLE }}
            />
            <m.line
              x1="13"
              y1="64"
              x2="55"
              y2="64"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.14, delay: 0.65, ease: SETTLE }}
            />
          </m.svg>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
