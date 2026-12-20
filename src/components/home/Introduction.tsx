'use client';

import React from 'react';
import Image from 'next/image';
import { CITIES, DEVELOPMENTS, SITE_CONTENT, STATUS_OPTIONS, getImageById } from '@/utils/data-content';
import { ScrollWords, Fade, Lines } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Button } from '@/components/ui/Button';
import styles from './Introduction.module.css';

function Chip({ id }: { id: string }) {
  const img = getImageById(id);
  return (
    <span className={styles.chip}>
      <Image src={img.src} alt="" fill sizes="160px" style={{ objectFit: 'cover', objectPosition: img.objectPosition }} />
    </span>
  );
}

export function Introduction() {
  const { introduction: c } = SITE_CONTENT;
  const fullText = `${c.statementBefore} ${c.statementMiddle} ${c.statementAfter}`;

  // Portfolio facts — derived from the data, never typed by hand.
  const statusCounts = STATUS_OPTIONS.map((s) => ({
    label: s.label.replace(' [year]', ''),
    count: DEVELOPMENTS.filter((d) => d.status === s.value).length,
  })).filter((s) => s.count > 0);

  return (
    <section className={`${styles.section} surface-ivory`} data-surface="light" aria-labelledby="intro-title">
      <div className="wrap">
        <SectionLabel num={c.num} label={c.label} />

        <h2 id="intro-title" className="sr-only">
          {fullText}
        </h2>
        <ScrollWords
          as="p"
          className={`t-statement ${styles.statement}`}
          ariaLabel=""
          segments={[
            c.statementBefore,
            { key: 'chip1', node: <Chip id={c.statementImage1} /> },
            c.statementMiddle,
            { key: 'chip2', node: <Chip id={c.statementImage2} /> },
            c.statementAfter,
          ]}
        />

        <div className={styles.lower}>
          <Fade className={styles.bodyCol}>
            <p className="t-lead">{c.body}</p>
            <Button href="/about" variant="text">
              {c.link}
            </Button>
          </Fade>

          <div className={styles.ledger} aria-label={c.ledgerLabel}>
            <span className={`t-meta muted ${styles.ledgerLabel}`}>{c.ledgerLabel}</span>
            <dl className={styles.figures}>
              <div className={styles.figure}>
                <dt className="t-meta muted">Developments</dt>
                <dd>
                  <Lines as="span" className={styles.figNum} lines={[String(DEVELOPMENTS.length).padStart(2, '0')]} />
                </dd>
              </div>
              <div className={styles.figure}>
                <dt className="t-meta muted">Cities</dt>
                <dd>
                  <Lines as="span" className={styles.figNum} lines={[String(CITIES.length).padStart(2, '0')]} delay={0.1} />
                </dd>
              </div>
            </dl>
            <ul className={styles.statuses}>
              {statusCounts.map((s) => (
                <li key={s.label}>
                  <span>{s.label}</span>
                  <span className="t-mono">{String(s.count).padStart(2, '0')}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
