'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { getImageById } from '@/utils/data-content';
import { Icon } from '@/components/ui/Icon';
import styles from './DetailGallery.module.css';

const Lightbox = dynamic(() => import('./Lightbox').then((mod) => mod.Lightbox), {
  ssr: false,
});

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
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentImg = getImageById(imageIds[activeIndex] ?? imageIds[0]!);
  const total = imageIds.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  return (
    <>
      <div className={styles.galleryHero}>
        <Image
          src={currentImg.src}
          alt={currentImg.alt}
          fill
          priority={activeIndex === 0}
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition }}
          onClick={() => setLightboxOpen(true)}
        />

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
                  onClick={() => setActiveIndex(idx)}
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
          onChangeIndex={setActiveIndex}
          onClose={() => setLightboxOpen(false)}
        />
      ) : null}
    </>
  );
}
