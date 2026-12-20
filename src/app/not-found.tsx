import React from 'react';
import type { Metadata } from 'next';
import { SITE_CONTENT } from '@/utils/data-content';
import { Fade, Lines } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import styles from './not-found.module.css';

export const metadata: Metadata = { title: 'Not found — AVENOR' };

/** A plan with one room missing: the page the visitor asked for. */
function MissingRoom() {
  return (
    <svg className={styles.plan} viewBox="0 0 320 220" fill="none" aria-hidden="true">
      <rect x="10" y="10" width="300" height="200" stroke="currentColor" strokeWidth="3" />
      <line x1="120" y1="10" x2="120" y2="210" stroke="currentColor" strokeWidth="1.5" />
      <line x1="10" y1="110" x2="120" y2="110" stroke="currentColor" strokeWidth="1.5" />
      <line x1="120" y1="140" x2="310" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <rect x="150" y="34" width="130" height="80" stroke="var(--bronze-400)" strokeWidth="1" strokeDasharray="5 5" />
      <text x="215" y="78" textAnchor="middle" className={styles.planLabel}>
        404
      </text>
    </svg>
  );
}

export default function NotFound() {
  const { notFound } = SITE_CONTENT;
  return (
    <section className={`${styles.page} surface-charcoal`} data-surface="dark" aria-labelledby="nf-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.text}>
          <Fade trigger="stage">
            <span className="t-meta muted">{notFound.label}</span>
          </Fade>
          <Lines as="h1" id="nf-title" trigger="stage" delay={0.05} className="t-h2" lines={[notFound.title]} />
          <Fade trigger="stage" delay={0.3}>
            <p className="t-lead muted">{notFound.standfirst}</p>
          </Fade>
          <Fade trigger="stage" delay={0.4} className={styles.actions}>
            <Button href="/" variant="solid">
              {notFound.cta}
            </Button>
            <Button href="/developments" variant="text">
              Developments
            </Button>
            <Button href="/journal" variant="text">
              Journal
            </Button>
          </Fade>
        </div>
        <Fade trigger="stage" delay={0.2} className={styles.visual}>
          <MissingRoom />
        </Fade>
      </div>
    </section>
  );
}
