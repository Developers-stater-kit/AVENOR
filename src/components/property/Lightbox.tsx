'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { m, AnimatePresence } from 'motion/react';
import { getImageById } from '@/utils/data-content';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import { Icon } from '@/components/ui/Icon';
import styles from './Lightbox.module.css';

const DRAFT: [number, number, number, number] = [0.65, 0, 0.35, 1];

interface LightboxProps {
  title: string;
  imageIds: string[];
  activeIndex: number;
  onChangeIndex: (idx: number) => void;
  onClose: () => void;
}

export function Lightbox({
  title,
  imageIds,
  activeIndex,
  onChangeIndex,
  onClose,
}: LightboxProps) {
  const reduced = useAppReducedMotion();
  const [direction, setDirection] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const currentImg = getImageById(imageIds[activeIndex] ?? imageIds[0]!);

  const step = (nextIdx: number, dir: number) => {
    setDirection(dir);
    onChangeIndex(nextIdx);
  };

  useEffect(() => {
    document.body.classList.add('scroll-locked');
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setDirection(1);
        onChangeIndex((activeIndex + 1) % imageIds.length);
      }
      if (e.key === 'ArrowLeft') {
        setDirection(-1);
        onChangeIndex((activeIndex - 1 + imageIds.length) % imageIds.length);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('scroll-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, imageIds.length, onChangeIndex, onClose]);

  return (
    <m.div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} gallery lightbox`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0.12 : 0.24, ease: DRAFT }}
    >
      <div className={styles.topBar}>
        <span className={styles.counter}>
          {String(activeIndex + 1).padStart(2, '0')} / {String(imageIds.length).padStart(2, '0')}
        </span>
        <span className={styles.title}>{title} · gallery</span>
        <button ref={closeRef} type="button" className={styles.closeBtn} onClick={onClose}>
          <span>Close</span>
          <Icon name="close" size={18} />
        </button>
      </div>

      <div
        className={styles.stage}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) > 48) {
            if (delta < 0) step((activeIndex + 1) % imageIds.length, 1);
            else step((activeIndex - 1 + imageIds.length) % imageIds.length, -1);
          }
        }}
      >
        <button
          type="button"
          className={styles.arrowPrev}
          aria-label="Previous image"
          onClick={() => step((activeIndex - 1 + imageIds.length) % imageIds.length, -1)}
        >
          <Icon name="arrow-left" size={20} />
        </button>

        <div className={styles.imgBox} style={{ overflow: 'hidden' }}>
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={`${currentImg.id}-${activeIndex}`}
              style={{ position: 'absolute', inset: 0 }}
              initial={reduced ? { opacity: 0 } : { opacity: 0, x: direction > 0 ? 48 : -48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, x: direction > 0 ? -48 : 48 }}
              transition={{ duration: reduced ? 0.14 : 0.36, ease: DRAFT }}
            >
              <Image
                src={currentImg.src}
                alt={currentImg.alt}
                fill
                sizes="1040px"
                style={{ objectFit: 'contain' }}
              />
            </m.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          className={styles.arrowNext}
          aria-label="Next image"
          onClick={() => step((activeIndex + 1) % imageIds.length, 1)}
        >
          <Icon name="arrow" size={20} />
        </button>
      </div>

      <div className={styles.captionRow}>
        <span>{currentImg.caption}</span>
        <span>Keyboard: ← → · Esc</span>
      </div>

      <div className={styles.thumbs}>
        {imageIds.map((id, idx) => {
          const thumb = getImageById(id);
          return (
            <button
              key={`${id}-${idx}`}
              type="button"
              aria-label={`View image ${idx + 1}`}
              className={`${styles.thumb} ${idx === activeIndex ? styles.thumbActive : ''}`.trim()}
              onClick={() => step(idx, idx > activeIndex ? 1 : -1)}
            >
              <Image src={thumb.src} alt="" fill sizes="120px" style={{ objectFit: 'cover' }} />
            </button>
          );
        })}
      </div>
    </m.div>
  );
}
