'use client';

import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { JOURNAL_CATEGORIES, JOURNAL_ENTRIES, getImageById, type JournalCategory, type JournalEntry } from '@/utils/data-content';
import { TLink } from '@/components/motion/Transition';
import { EASE_SETTLE } from '@/components/motion/Reveal';
import { Media } from '@/components/ui/Media';
import styles from './Journal.module.css';

function Entry({ entry, lead, index }: { entry: JournalEntry; lead?: boolean; index: number }) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const img = getImageById(entry.imageId);
  return (
    <TLink
      href={`/journal/${entry.slug}`}
      className={`${styles.entry} ${lead ? styles.entryLead : ''}`}
      expandFrom={() => imgRef.current}
      data-cursor="Read"
    >
      <div className={styles.entryMedia}>
        <Media
          image={img}
          sizes={lead ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 1024px) 28vw, 100vw'}
          className={styles.entryFrame}
          imgRef={imgRef}
          delay={lead ? 0 : (index % 3) * 0.06}
          parallax={lead ? 6 : 0}
        />
      </div>
      <div className={styles.entryText}>
        <span className={`t-meta ${styles.entryCat}`}>
          {entry.category}
          <span className="t-mono muted"> · {entry.readTime}</span>
        </span>
        <span className={lead ? `t-h2 ${styles.entryTitleLead}` : styles.entryTitle}>{entry.title}</span>
        {lead ? <span className={`t-lead muted ${styles.entryDeck}`}>{entry.deck}</span> : null}
        <span className={`t-mono muted ${styles.entryBy}`}>
          {entry.author} · {entry.date}
        </span>
      </div>
    </TLink>
  );
}

export function JournalList() {
  const [cat, setCat] = useState<JournalCategory>('All');
  const list = useMemo(() => (cat === 'All' ? JOURNAL_ENTRIES : JOURNAL_ENTRIES.filter((e) => e.category === cat)), [cat]);
  const counts = useMemo(
    () => Object.fromEntries(JOURNAL_CATEGORIES.map((c) => [c, c === 'All' ? JOURNAL_ENTRIES.length : JOURNAL_ENTRIES.filter((e) => e.category === c).length])),
    [],
  );
  const [lead, ...rest] = list;

  return (
    <section className={`${styles.list} surface-ivory`} data-surface="light" aria-label="Journal entries">
      <div className="wrap">
        <div className={styles.tabs} role="toolbar" aria-label="Filter by subject">
          {JOURNAL_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              disabled={counts[c] === 0}
              className={`${styles.tab} ${cat === c ? styles.tabOn : ''}`}
              onClick={() => setCat(c)}
            >
              {c}
              <sup className="t-mono">{String(counts[c] ?? 0).padStart(2, '0')}</sup>
              {cat === c ? <m.span layoutId="journal-tab" className={styles.tabLine} transition={{ duration: 0.55, ease: EASE_SETTLE }} /> : null}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={cat}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_SETTLE }}
          >
            {lead ? <Entry entry={lead} lead index={0} /> : null}
            {rest.length > 0 ? (
              <div className={styles.grid}>
                {rest.map((e, i) => (
                  <div key={e.slug} className={styles[`g${i % 3}`]}>
                    <Entry entry={e} index={i} />
                  </div>
                ))}
              </div>
            ) : null}
          </m.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
