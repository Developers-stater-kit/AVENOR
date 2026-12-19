import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getImageById, type Development } from '@/utils/data-content';
import { StatusTag } from '@/components/ui/StatusTag';
import styles from './PropertyCard.module.css';

interface PropertyCardProps {
  development: Development;
  size?: 'large' | 'standard';
  ratio?: '3:2' | '4:5' | '1:1';
  className?: string;
}

export function PropertyCard({
  development,
  size = 'standard',
  ratio = '4:5',
  className = '',
}: PropertyCardProps) {
  const img = getImageById(development.cardImageId);
  const ratioClass = ratio === '3:2' ? styles.r32 : ratio === '1:1' ? styles.r11 : styles.r45;

  return (
    <Link
      href={`/developments/${development.slug}`}
      className={`${styles.card} ${className}`.trim()}
    >
      <div className={`${styles.imageWrap} ${ratioClass}`}>
        <div className={styles.imgInner}>
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes={size === 'large' ? '(min-width:1280px) 737px, 100vw' : '(min-width:1280px) 411px, 100vw'}
            style={{ objectFit: 'cover', objectPosition: development.indexObjectPosition }}
          />
        </div>
      </div>

      <div className={styles.headRow}>
        <h2 className={`${styles.name} ${size === 'large' ? styles.nameLarge : styles.nameStd}`}>
          {development.name}
        </h2>
        <span className={styles.num}>{development.id}</span>
      </div>

      <div className={styles.metaRow}>
        <span>
          {development.city} · {development.type}
        </span>
        <StatusTag status={development.status} label={development.statusLabel} />
      </div>

      <p className={styles.sizes}>{development.sizesLine}</p>
    </Link>
  );
}
