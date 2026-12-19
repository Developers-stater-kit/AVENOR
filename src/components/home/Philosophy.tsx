'use client';

import React from 'react';
import Image from 'next/image';
import { SITE_CONTENT, getImageById } from '@/utils/data-content';
import { Container } from '@/components/layout/Container';
import { DatumReveal, FadeRise, LineReveal } from '@/components/motion/Reveal';
import { ParallaxFrame } from '@/components/motion/ParallaxFrame';
import { Button } from '@/components/ui/Button';
import styles from './Philosophy.module.css';

export function Philosophy() {
  const { philosophy } = SITE_CONTENT;
  const [p1, p2, p3] = philosophy.principles;
  const img1 = getImageById(p1!.imageId);
  const img2 = getImageById(p2!.imageId);
  const img3 = getImageById(p3!.imageId);

  return (
    <section id="philosophy" className={styles.section} aria-label="Philosophy">
      <Container>
        <DatumReveal num={philosophy.num} label={philosophy.label} />

        <div className={styles.pairs}>
          {/* i. */}
          <div className={styles.pair}>
            <ParallaxFrame className={styles.img1} intensity={9}>
              <Image
                src={img1.src}
                alt={img1.alt}
                fill
                sizes="(min-width:1280px) 519px, 100vw"
                style={{ objectFit: 'cover', objectPosition: img1.objectPosition }}
              />
            </ParallaxFrame>
            <div className={styles.text1}>
              <FadeRise>
                <span className="t-numeral">{p1!.numeral}</span>
              </FadeRise>
              <h2 className="t-h3">
                <LineReveal>{p1!.heading}</LineReveal>
              </h2>
              <FadeRise delay={0.1}>
                <p className={`t-body ${styles.body}`}>{p1!.body}</p>
              </FadeRise>
            </div>
          </div>

          {/* ii. */}
          <div className={styles.pair}>
            <div className={styles.text2}>
              <FadeRise>
                <span className="t-numeral">{p2!.numeral}</span>
              </FadeRise>
              <h2 className="t-h3">
                <LineReveal>{p2!.heading}</LineReveal>
              </h2>
              <FadeRise delay={0.1}>
                <p className={`t-body ${styles.body}`}>{p2!.body}</p>
              </FadeRise>
            </div>
            <ParallaxFrame className={styles.img2} intensity={9}>
              <Image
                src={img2.src}
                alt={img2.alt}
                fill
                sizes="(min-width:1280px) 845px, 100vw"
                style={{ objectFit: 'cover', objectPosition: img2.objectPosition }}
              />
            </ParallaxFrame>
          </div>

          {/* iii. */}
          <div className={`${styles.pair} ${styles.pair3}`}>
            <ParallaxFrame className={styles.img3} intensity={7}>
              <Image
                src={img3.src}
                alt={img3.alt}
                fill
                sizes="(min-width:1280px) 302px, 120px"
                style={{ objectFit: 'cover', objectPosition: '45% 50%' }}
              />
            </ParallaxFrame>
            <div className={styles.text3}>
              <FadeRise>
                <span className="t-numeral">{p3!.numeral}</span>
              </FadeRise>
              <h2 className={`t-h3 ${styles.heading3}`}>
                <LineReveal>{p3!.heading}</LineReveal>
              </h2>
              <FadeRise delay={0.12}>
                <Button href="/about" variant="text">
                  {philosophy.readApproach}
                </Button>
              </FadeRise>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
