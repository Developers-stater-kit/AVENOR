'use client';

import React from 'react';
import { JOURNAL_ENTRIES, SITE_CONTENT } from '@/utils/data-content';
import { Fade, Words } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Media } from '@/components/ui/Media';
import { Button } from '@/components/ui/Button';
import { TLink } from '@/components/motion/Transition';
import styles from './JournalTeaser.module.css';

export function JournalTeaser() {
  const { journalSection: c } = SITE_CONTENT;
  const lead = JOURNAL_ENTRIES.find((e) => e.lead) ?? JOURNAL_ENTRIES[0]!;
  const rest = JOURNAL_ENTRIES.filter((e) => e.slug !== lead.slug).slice(0, 3);

  return (
    <section className={`${styles.section} surface-ivory`} data-surface="light" aria-labelledby="journal-title">
      <div className="wrap">
        <SectionLabel num={c.num} label={c.label} />
        <div className={styles.head}>
          <Words as="h2" text={c.heading} className={`t-h2 ${styles.title}`} italicWords={['drawing']} />
          <Button href="/journal" variant="text">
            {c.allLink}
          </Button>
        </div>

        <div className={styles.grid}>
          <TLink href={`/journal/${lead.slug}`} className={styles.lead} data-cursor="Read">
            <Media image={lead.imageId} className={styles.leadImg} sizes="(min-width: 1024px) 56vw, 100vw" parallax={6} />
            <div className={styles.leadText}>
              <span className="t-meta accent">
                {lead.category} · {lead.readTime}
              </span>
              <h3 className={`t-h3 ${styles.leadTitle}`}>{lead.title}</h3>
              <p className="t-body muted">{lead.deck}</p>
            </div>
          </TLink>

          <ul className={styles.list}>
            {rest.map((e, i) => (
              <Fade as="li" key={e.slug} delay={i * 0.08}>
                <TLink href={`/journal/${e.slug}`} className={styles.item} data-cursor="Read">
                  <Media image={e.imageId} className={styles.itemImg} sizes="160px" reveal="none" />
                  <div className={styles.itemText}>
                    <span className="t-meta muted">{e.category}</span>
                    <span className={styles.itemTitle}>{e.title}</span>
                  </div>
                </TLink>
              </Fade>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
