'use client';

import React, { useRef } from 'react';
import { m, useInView } from 'motion/react';
import { SITE_CONTENT } from '@/utils/data-content';
import { TLink } from '@/components/motion/Transition';
import { Lines } from '@/components/motion/Reveal';
import styles from './Footer.module.css';

const DRAW: [number, number, number, number] = [0.65, 0, 0.35, 1];

/** The full-width wordmark, drafted stroke by stroke as the page ends. */
function DraftedWordmark() {
  const ref = useRef<SVGSVGElement>(null);
  const shown = useInView(ref, { once: true, amount: 0.4 });

  const strokes = [
    <polyline key="av" points="0,100 34,0 68,100 102,0" />,
    <line key="avx" x1="13" y1="64" x2="55" y2="64" />,
    <line key="e1" x1="137" y1="0" x2="137" y2="100" />,
    <line key="e2" x1="137" y1="5" x2="188" y2="5" />,
    <line key="e3" x1="137" y1="50" x2="188" y2="50" />,
    <line key="e4" x1="137" y1="95" x2="188" y2="95" />,
    <polyline key="n" points="223,100 223,2 283,98 283,0" />,
    <circle key="o" cx="368" cy="50" r="45" transform="rotate(-90 368 50)" />,
    <path key="r" d="M453,100 V5 H486 A22.5 22.5 0 0 1 486,50 H453" />,
    <line key="rl" x1="478" y1="50" x2="512" y2="100" />,
  ];

  return (
    <svg
      ref={ref}
      className={styles.wordmark}
      viewBox="-5 -6 528 112"
      fill="none"
      stroke="currentColor"
      strokeWidth={3.2}
      strokeLinecap="square"
      strokeLinejoin="miter"
      strokeMiterlimit={10}
      role="img"
      aria-label="AVENOR"
    >
      {strokes.map((el, i) => {
        const Comp = m[el.type as 'line' | 'polyline' | 'circle' | 'path'] as React.ElementType;
        return (
          <Comp
            key={el.key}
            {...el.props}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: shown ? 1 : 0, opacity: shown ? 1 : 0 }}
            transition={{
              pathLength: { duration: 1.6, delay: 0.1 + i * 0.07, ease: DRAW },
              opacity: { duration: 0.01, delay: 0.1 + i * 0.07 },
            }}
          />
        );
      })}
    </svg>
  );
}

export function Footer() {
  const { brand, footer, social } = SITE_CONTENT;

  return (
    <footer className={`${styles.footer} surface-ink`} data-surface="dark">
      <div className="wrap">
        <div className={styles.top}>
          <Lines
            as="p"
            className={`t-h2 ${styles.statement}`}
            lines={[
              'Measured,',
              <>
                then <span className="t-italic">built.</span>
              </>,
            ]}
          />
          <div className={styles.topSide}>
            <p className="t-lead muted">
              Visits are by appointment, on site, with someone who knows the drawings.
            </p>
            <TLink href="/contact" className={styles.cta}>
              <span>{footer.cta}</span>
              <span className={styles.ctaArrow} aria-hidden="true" />
            </TLink>
          </div>
        </div>

        <div className={styles.grid}>
          {footer.columns.map((col) => (
            <nav key={col.title} className={styles.col} aria-label={col.title}>
              <span className="t-meta muted">{col.title}</span>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <TLink href={l.href} className="u-link">
                      {l.label}
                    </TLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className={styles.col}>
            <span className="t-meta muted">Contact</span>
            <ul>
              <li>
                <a href={`tel:${brand.phoneShort}`} className="u-link">{brand.phone}</a>
              </li>
              <li>
                <a href={`mailto:${brand.email}`} className="u-link">{brand.email}</a>
              </li>
              <li className="muted">{brand.officeLine1}</li>
              <li className="muted">{brand.officeLine2}</li>
              <li className="muted">{brand.hours}</li>
            </ul>
          </div>

          <div className={styles.col}>
            <span className="t-meta muted">Follow</span>
            <ul>
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="u-link">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <DraftedWordmark />

        <div className={styles.bottom}>
          <span>
            © {brand.year} {brand.legalEntity} · {brand.cin}
          </span>
          <span className={styles.note}>
            {brand.reraFooterNote} {brand.imageryNote}
          </span>
          <span className={styles.legal}>
            {footer.legal.map((l) => (
              <TLink key={l.href} href={l.href} className="u-link">
                {l.label}
              </TLink>
            ))}
            <a href="#main-content" className="u-link">
              Back to top ↑
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
