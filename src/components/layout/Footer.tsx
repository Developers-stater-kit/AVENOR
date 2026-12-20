'use client';

import React from 'react';
import Link from 'next/link';
import { m } from 'motion/react';
import { SITE_CONTENT, DEVELOPMENTS } from '@/utils/data-content';
import { Button } from '@/components/ui/Button';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import styles from './Footer.module.css';

const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Footer() {
  const reduced = useAppReducedMotion();
  const { brand, social } = SITE_CONTENT;

  const strokes = [
    { d: 'M0,100 L34,0 L68,100 L102,0', delay: 0.32 },
    { d: 'M13,64 L55,64', delay: 0.48 },
    { d: 'M136,0 L136,100 M136,5 L188,5 M136,50 L188,50 M136,95 L188,95', delay: 0.0 },
    { d: 'M222,100 L222,2 L283,98 L283,0', delay: 0.08 },
    { d: 'M368,4 A46,46 0 1,1 367.99,4', delay: 0.16 },
    { d: 'M452,100 V5 H486 A22.5,22.5 0 0,1 486,50 H452 M478,50 L512,100', delay: 0.24 },
  ];

  return (
    <footer className={`${styles.footer} surface-dark`}>
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <div className={styles.brandCol}>
            <p className={styles.tagline}>{brand.tagline}</p>
            <Button href="/contact" variant="secondary" surface="dark">
              Arrange a private visit
            </Button>
          </div>

          <div className={styles.columns}>
            <div className={styles.col}>
              <span className={styles.colLabel}>Developments</span>
              <div className={styles.linkList}>
                {DEVELOPMENTS.map((dev) => (
                  <Link key={dev.slug} href={`/developments/${dev.slug}`} className={styles.link}>
                    {dev.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className={styles.col}>
              <span className={styles.colLabel}>Company</span>
              <div className={styles.linkList}>
                <Link href="/#philosophy" className={styles.link}>Philosophy</Link>
                <Link href="/about" className={styles.link}>About</Link>
                <Link href="/journal" className={styles.link}>Journal</Link>
                <Link href="/contact" className={styles.link}>Contact</Link>
              </div>
            </div>

            <div className={styles.col}>
              <span className={styles.colLabel}>Contact</span>
              <div className={styles.linkList}>
                <span className={styles.link}>{brand.phoneShort}</span>
                <span className={styles.link}>{brand.email}</span>
                <span className={styles.link}>{brand.officeShort}</span>
              </div>
            </div>

            <div className={styles.col}>
              <span className={styles.colLabel}>Follow</span>
              <div className={styles.linkList}>
                {social.map((item) => (
                  <a key={item.label} href={item.href} className={styles.link}>
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.wordmarkWrap}>
          <svg
            className={styles.wordmarkSvg}
            viewBox="-5 -6 528 112"
            fill="none"
            stroke="currentColor"
            strokeWidth={8}
            strokeLinecap="square"
            strokeLinejoin="miter"
            strokeMiterlimit={10}
            role="img"
            aria-label="AVENOR"
          >
            {strokes.map((st, idx) =>
              reduced ? (
                <path key={idx} d={st.d} />
              ) : (
                <m.path
                  key={idx}
                  d={st.d}
                  initial={{ pathLength: 0, opacity: 0.2 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.08 }}
                  transition={{ duration: 0.9, delay: st.delay, ease: SETTLE }}
                />
              ),
            )}
          </svg>
        </div>

        <div className={styles.legalRow}>
          <span>
            © {brand.year} {brand.legalEntity} · CIN {brand.cin}
          </span>
          <span>{brand.reraFooterNote}</span>
          <div className={styles.legalLinks}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <button
              type="button"
              className={styles.backTop}
              onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
            >
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
