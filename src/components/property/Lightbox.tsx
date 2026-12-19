'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { getImageById } from '@/utils/data-content';
import { Icon } from '@/components/ui/Icon';
import styles from './Lightbox.module.css';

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
  const closeRef = useRef<HTMLButtonElement>(null);
  const currentImg = getImageById(imageIds[activeIndex] ?? imageIds[0]!);

  useEffect(() => {
    document.body.classList.add('scroll-locked');
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % imageIds.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + imageIds.length) % imageIds.length);
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('scroll-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, imageIds.length, onChangeIndex, onClose]);

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={`${title} gallery lightbox`}>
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

      <div className={styles.stage}>
        <button
          type="button"
          className={styles.arrowPrev}
          aria-label="Previous image"
          onClick={() => onChangeIndex((activeIndex - 1 + imageIds.length) % imageIds.length)}
        >
          <Icon name="arrow-left" size={20} />
        </button>

        <div className={styles.imgBox}>
          <Image
            src={currentImg.src}
            alt={currentImg.alt}
            fill
            sizes="1040px"
            style={{ objectFit: 'contain' }}
          />
        </div>

        <button
          type="button"
          className={styles.arrowNext}
          aria-label="Next image"
          onClick={() => onChangeIndex((activeIndex + 1) % imageIds.length)}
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
              onClick={() => onChangeIndex(idx)}
            >
              <Image src={thumb.src} alt="" fill sizes="120px" style={{ objectFit: 'cover' }} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
