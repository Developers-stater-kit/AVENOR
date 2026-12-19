'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  JOURNAL_CATEGORIES,
  JOURNAL_ENTRIES,
  getImageById,
  type JournalCategory,
} from '@/utils/data-content';
import { Container } from '@/components/layout/Container';
import styles from './Journal.module.css';

export function JournalListClient() {
  const [category, setCategory] = useState<JournalCategory>('All');

  const filtered = useMemo(() => {
    if (category === 'All') return JOURNAL_ENTRIES;
    return JOURNAL_ENTRIES.filter((entry) => entry.category === category);
  }, [category]);

  const lead = filtered[0];
  const rest = filtered.slice(1);
  const slotClasses = [styles.jSlot0, styles.jSlot1, styles.jSlot2, styles.jSlot3, styles.jSlot4];
  const ratios = [styles.r11, styles.r32, styles.r45, styles.r45, styles.r11];

  return (
    <section className={styles.page}>
      <Container>
        <div className={styles.titleRow}>
          <h1 className={`${styles.title} t-display`}>Journal</h1>
          <div className={styles.tabs} role="tablist" aria-label="Filter journal entries">
            {JOURNAL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`${styles.tab} ${category === cat ? styles.tabActive : ''}`.trim()}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {lead ? (
          <Link href={`/journal/${lead.slug}`} className={styles.leadCard}>
            <div className={styles.leadImg}>
              <Image
                src={getImageById(lead.imageId).src}
                alt={getImageById(lead.imageId).alt}
                fill
                priority
                sizes="(min-width:1280px) 845px, 100vw"
                style={{ objectFit: 'cover', objectPosition: getImageById(lead.imageId).objectPosition }}
              />
            </div>
            <div className={styles.leadText}>
              <span className="t-label" style={{ color: 'var(--color-lichen)' }}>
                {lead.category} · {lead.readTime}
              </span>
              <h2 className={styles.leadTitle}>{lead.title}</h2>
              <p className="t-body" style={{ color: 'var(--color-lichen)' }}>
                {lead.deck}
              </p>
              <span className="t-caption" style={{ color: 'var(--color-lichen)' }}>
                {lead.author} · {lead.date}
              </span>
            </div>
          </Link>
        ) : null}

        <div className={styles.grid}>
          {rest.map((entry, idx) => {
            const img = getImageById(entry.imageId);
            return (
              <Link
                key={entry.slug}
                href={`/journal/${entry.slug}`}
                className={`${styles.card} ${category === 'All' ? (slotClasses[idx] ?? '') : styles.jSlot0}`.trim()}
              >
                <div className={`${styles.cardImg} ${ratios[idx % ratios.length]}`}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width:1280px) 480px, 100vw"
                    style={{ objectFit: 'cover', objectPosition: img.objectPosition }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span className="t-label" style={{ color: 'var(--color-lichen)' }}>
                    {entry.category}
                  </span>
                  <h3 className={styles.cardTitle}>{entry.title}</h3>
                </div>
              </Link>
            );
          })}
        </div>

        <div className={styles.moreWrap}>
          <button type="button" className={styles.moreBtn} onClick={() => setCategory('All')}>
            All entries shown
          </button>
        </div>
      </Container>
    </section>
  );
}
