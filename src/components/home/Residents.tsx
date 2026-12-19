'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { m, AnimatePresence } from 'motion/react';
import { SITE_CONTENT, getImageById } from '@/utils/data-content';
import { Container } from '@/components/layout/Container';
import { DatumReveal, FadeRise } from '@/components/motion/Reveal';
import { ParallaxFrame } from '@/components/motion/ParallaxFrame';
import { Icon } from '@/components/ui/Icon';
import styles from './Residents.module.css';

const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Residents() {
  const { residents } = SITE_CONTENT;
  const [index, setIndex] = useState(0);
  const img = getImageById(residents.imageId);
  const quote = residents.quotes[index] ?? residents.quotes[0]!;

  const prev = () => setIndex((i) => (i - 1 + residents.quotes.length) % residents.quotes.length);
  const next = () => setIndex((i) => (i + 1) % residents.quotes.length);

  return (
    <section className={styles.section} aria-label="Residents">
      <Container>
        <DatumReveal num={residents.num} label={residents.label} />

        <div className={styles.layout}>
          <div className={styles.mediaCol}>
            <ParallaxFrame className={styles.imageWrap} intensity={8}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width:1280px) 628px, 100vw"
                style={{ objectFit: 'cover', objectPosition: img.objectPosition }}
              />
            </ParallaxFrame>
            <p className={styles.caption}>{residents.caption}</p>
          </div>

          <FadeRise className={styles.quoteCol} delay={0.1}>
            <span className={styles.mark} aria-hidden="true">
              “
            </span>
            <AnimatePresence mode="wait">
              <m.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: SETTLE }}
                style={{ display: 'flex', flexDirection: 'column', gap: 28 }}
              >
                <blockquote className={`${styles.quote} t-quote`}>{quote.text}</blockquote>
                <div className={styles.attribution}>
                  <span className={styles.author}>{quote.author}</span>
                  <span className={styles.context}>{quote.context}</span>
                </div>
              </m.div>
            </AnimatePresence>

            <div className={styles.controls}>
              <button
                type="button"
                className={styles.arrowBtn}
                onClick={prev}
                aria-label="Previous resident note"
              >
                <Icon name="arrow-left" size={18} />
              </button>
              <span className={styles.counter}>0{index + 1} / [—]</span>
              <button
                type="button"
                className={styles.arrowBtn}
                onClick={next}
                aria-label="Next resident note"
              >
                <Icon name="arrow" size={18} />
              </button>
            </div>

            <p className={styles.note}>{residents.note}</p>
          </FadeRise>
        </div>
      </Container>
    </section>
  );
}
