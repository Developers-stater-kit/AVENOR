'use client';

import React, { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { m, AnimatePresence } from 'motion/react';
import { getImageById } from '@/utils/data-content';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import { Icon } from '@/components/ui/Icon';
import styles from './DetailGallery.module.css';

const Lightbox = dynamic(() => import('./Lightbox').then((mod) => mod.Lightbox), {
  ssr: false,
});

const DRAFT: [number, number, number, number] = [0.65, 0, 0.35, 1];

interface DetailGalleryProps {
  title: string;
  imageIds: string[];
  objectPosition?: string;
}

export function DetailGallery({
  title,
  imageIds,
  objectPosition = '50% 45%',
}: DetailGalleryProps) {
  const reduced = useAppReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const currentImg = getImageById(imageIds[activeIndex] ?? imageIds[0]!);
  const total = imageIds.length;

  const goTo = (nextIdx: number, dir: number) => {
    setDirection(dir);
    setActiveIndex(nextIdx);
  };
  const prev = () => goTo((activeIndex - 1 + total) % total, -1);
  const next = () => goTo((activeIndex + 1) % total, 1);

  return (
    <>
      <div
        className={styles.galleryHero}
        tabIndex={0}
        aria-label={`${title} image gallery. Use left and right arrow keys to browse.`}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') next();
          if (e.key === 'ArrowLeft') prev();
        }}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) > 48) {
            if (delta < 0) next();
            else prev();
          }
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={`${currentImg.id}-${activeIndex}`}
            style={{ position: 'absolute', inset: 0 }}
            initial={
              reduced ? { opacity: 0 } : { opacity: 0.2, x: direction > 0 ? 32 : -32, scale: 1.03 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: direction > 0 ? -24 : 24 }}
            transition={{ duration: reduced ? 0.14 : 0.48, ease: DRAFT }}
          >
            <Image
              src={currentImg.src}
              alt={currentImg.alt}
              fill
              priority={activeIndex === 0}
              sizes="100vw"
              style={{ objectFit: 'cover', objectPosition }}
              onClick={() => setLightboxOpen(true)}
            />
          </m.div>
        </AnimatePresence>

        <div className={styles.bottomBar}>
          <div className={styles.thumbs}>
            {imageIds.slice(0, 6).map((id, idx) => {
              const t = getImageById(id);
              return (
                <button
                  key={`${id}-${idx}`}
                  type="button"
                  aria-label={`Show image ${idx + 1}`}
                  className={`${styles.thumb} ${idx === activeIndex ? styles.thumbActive : ''}`.trim()}
                  onClick={() => goTo(idx, idx > activeIndex ? 1 : -1)}
                >
                  <Image src={t.src} alt="" fill sizes="96px" style={{ objectFit: 'cover' }} />
                </button>
              );
            })}
          </div>

          <div className={styles.plate}>
            <button type="button" className={styles.arrowBtn} onClick={prev} aria-label="Previous image">
              <Icon name="arrow-left" size={16} />
            </button>
            <span className={styles.counter}>
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button type="button" className={styles.arrowBtn} onClick={next} aria-label="Next image">
              <Icon name="arrow" size={16} />
            </button>
            <button type="button" className={styles.viewAllBtn} onClick={() => setLightboxOpen(true)}>
              <span>View all {total}</span>
              <Icon name="expand" size={16} />
            </button>
          </div>
        </div>

        <div className={styles.mobileBars} aria-hidden="true">
          {imageIds.slice(0, 6).map((id, idx) => (
            <span
              key={id}
              className={`${styles.mobileBar} ${idx === activeIndex % 6 ? styles.mobileBarActive : ''}`.trim()}
            />
          ))}
        </div>
      </div>

      {lightboxOpen ? (
        <Lightbox
          title={title}
          imageIds={imageIds}
          activeIndex={activeIndex}
          onChangeIndex={(idx) => goTo(idx, idx > activeIndex ? 1 : -1)}
          onClose={() => setLightboxOpen(false)}
        />
      ) : null}
    </>
  );
}
