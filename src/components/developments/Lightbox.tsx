'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, m } from 'motion/react';
import { getImageById } from '@/utils/data-content';
import { EASE_CURTAIN, EASE_SETTLE } from '@/components/motion/Reveal';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import styles from './Lightbox.module.css';

interface LightboxProps {
  title: string;
  imageIds: string[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  /** Labels images that are studies rather than views of this building. */
  noteFor?: (id: string) => string | null;
}

export function Lightbox({ title, imageIds, index, onIndex, onClose, noteFor }: LightboxProps) {
  const reduced = useAppReducedMotion();
  const [dir, setDir] = useState(1);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const n = imageIds.length;
  const img = getImageById(imageIds[index] ?? imageIds[0]!);
  const note = noteFor?.(img.id) ?? null;

  const go = useCallback(
    (step: number) => {
      setDir(step);
      onIndex((index + step + n) % n);
    },
    [index, n, onIndex],
  );

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    document.documentElement.classList.add('is-locked');
    closeRef.current?.focus();
    return () => {
      document.documentElement.classList.remove('is-locked');
      prev?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab' && rootRef.current) {
        const f = Array.from(rootRef.current.querySelectorAll<HTMLElement>('button:not([disabled])'));
        if (f.length === 0) return;
        const first = f[0]!;
        const last = f[f.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, onClose]);

  return (
    <m.div
      ref={rootRef}
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} gallery`}
      initial={{ clipPath: reduced ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)', opacity: reduced ? 0 : 1 }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      exit={{ clipPath: reduced ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', opacity: reduced ? 0 : 1 }}
      transition={{ duration: reduced ? 0.2 : 0.8, ease: EASE_CURTAIN }}
    >
      <div className={styles.top}>
        <span className={`t-mono ${styles.counter}`} aria-live="polite">
          {String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </span>
        <span className={styles.title}>{title}</span>
        <button ref={closeRef} type="button" className={styles.close} onClick={onClose}>
          Close
          <span className={styles.closeX} aria-hidden="true" />
        </button>
      </div>

      <div
        className={styles.stage}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const d = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
          touchX.current = null;
          if (Math.abs(d) > 48) go(d < 0 ? 1 : -1);
        }}
      >
        <button type="button" className={`${styles.nav} ${styles.prev}`} aria-label="Previous image" onClick={() => go(-1)}>
          <span className={styles.chev} aria-hidden="true" />
        </button>

        <div className={styles.frame}>
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <m.div
              key={`${img.id}-${index}`}
              className={styles.slide}
              custom={dir}
              initial={reduced ? { opacity: 0 } : { clipPath: dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }}
              animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
              exit={reduced ? { opacity: 0 } : { opacity: 0.4, transition: { duration: 0.7, ease: EASE_SETTLE } }}
              transition={{ duration: reduced ? 0.2 : 0.9, ease: EASE_CURTAIN }}
            >
              <Image src={img.src} alt={img.alt} fill sizes="90vw" quality={85} style={{ objectFit: 'contain' }} />
            </m.div>
          </AnimatePresence>
        </div>

        <button type="button" className={`${styles.nav} ${styles.next}`} aria-label="Next image" onClick={() => go(1)}>
          <span className={styles.chev} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.caption}>
        <span>
          {img.caption}
          {note ? <span className={styles.note}> · {note}</span> : null}
        </span>
        <span className={`t-mono ${styles.keys}`} aria-hidden="true">
          ← → · Esc
        </span>
      </div>

      <div className={styles.thumbs}>
        {imageIds.map((id, i) => {
          const t = getImageById(id);
          return (
            <button
              key={`${id}-${i}`}
              type="button"
              aria-label={`Image ${i + 1}: ${t.caption}`}
              aria-current={i === index}
              className={`${styles.thumb} ${i === index ? styles.thumbOn : ''}`}
              onClick={() => {
                setDir(i > index ? 1 : -1);
                onIndex(i);
              }}
            >
              <Image src={t.src} alt="" fill sizes="120px" style={{ objectFit: 'cover' }} />
            </button>
          );
        })}
      </div>
    </m.div>
  );
}
