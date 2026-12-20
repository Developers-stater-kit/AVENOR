'use client';

import React, { useEffect, useRef, useState } from 'react';
import { m, useMotionValue, useSpring } from 'motion/react';
import { useAppReducedMotion } from './MotionProvider';
import styles from './Cursor.module.css';

/**
 * Context-aware companion cursor.
 *
 * The native pointer is never hidden. A small bronze point trails it, and
 * over any element carrying data-cursor="View" (Drag, Explore, Read…) the point
 * opens into a labelled disc. Fine pointers with hover only; disabled on
 * touch devices and under reduced motion.
 */
export function Cursor() {
  const reduced = useAppReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const lastLabel = useRef<string | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 42, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 520, damping: 42, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(mq.matches && !reduced);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = (e.target as Element | null)?.closest<HTMLElement>('[data-cursor]');
      const next = target?.dataset.cursor ?? null;
      if (next !== lastLabel.current) {
        lastLabel.current = next;
        setLabel(next);
      }
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    // A click can open an overlay or start a route change under a still pointer:
    // re-read what is beneath it once the DOM has settled.
    const resample = () => {
      const el = document.elementFromPoint(x.get(), y.get());
      const next = el?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? null;
      if (next !== lastLabel.current) {
        lastLabel.current = next;
        setLabel(next);
      }
    };
    const onUp = () => {
      setPressed(false);
      window.setTimeout(resample, 120);
      window.setTimeout(resample, 900);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const active = Boolean(label);

  return (
    <m.div
      className={styles.cursor}
      style={{ x: sx, y: sy }}
      aria-hidden="true"
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
    >
      <m.div
        className={`${styles.disc} ${active ? styles.discActive : ''}`}
        animate={{
          scale: active ? (pressed ? 0.9 : 1) : pressed ? 0.6 : 0.09,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      >
        <m.span
          className={styles.label}
          animate={{ opacity: active ? 1 : 0, y: active ? 0 : 6 }}
          transition={{ duration: active ? 0.32 : 0.12, delay: active ? 0.06 : 0 }}
        >
          {label ?? lastLabel.current ?? ''}
        </m.span>
      </m.div>
    </m.div>
  );
}
