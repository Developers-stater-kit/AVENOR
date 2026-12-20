'use client';

import React, { useRef } from 'react';
import { m, useScroll, useSpring } from 'motion/react';
import { getImageById, type JournalEntry } from '@/utils/data-content';
import { TLink } from '@/components/motion/Transition';
import { Media } from '@/components/ui/Media';
import styles from './Journal.module.css';

/** Article body with a hairline reading-progress rule pinned to the top edge. */
export function ArticleBody({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 40%', 'end 60%'] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  return (
    <div ref={ref} className={className}>
      <m.div className={styles.progress} style={{ scaleX }} aria-hidden="true" />
      {children}
    </div>
  );
}

export function RelatedEntry({ entry }: { entry: JournalEntry }) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const img = getImageById(entry.imageId);
  return (
    <TLink href={`/journal/${entry.slug}`} className={styles.entry} expandFrom={() => imgRef.current} data-cursor="Read">
      <div className={styles.entryMedia}>
        <Media image={img} sizes="(min-width: 1024px) 28vw, 100vw" className={styles.entryFrame} imgRef={imgRef} />
      </div>
      <div className={styles.entryText}>
        <span className={`t-meta ${styles.entryCat}`}>{entry.category}</span>
        <span className={styles.entryTitle}>{entry.title}</span>
      </div>
    </TLink>
  );
}
