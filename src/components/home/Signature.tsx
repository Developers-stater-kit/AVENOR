'use client';

import React from 'react';
import Image from 'next/image';
import { DEVELOPMENTS, SITE_CONTENT, getImageById } from '@/utils/data-content';
import { DatumReveal, FadeRise, LineReveal } from '@/components/motion/Reveal';
import { ParallaxFrame } from '@/components/motion/ParallaxFrame';
import { Button } from '@/components/ui/Button';
import styles from './Signature.module.css';

export function Signature() {
  const { signature, brand } = SITE_CONTENT;
  const antara = DEVELOPMENTS[0]!;
  const mainImg = getImageById('IMG-02');
  const insetImg = getImageById('IMG-10');

  const facts = [
    { label: 'Location', value: `Bengaluru, ${antara.neighbourhood}`, mobile: false },
    { label: 'Homes', value: antara.homes, mobile: true },
    { label: 'Architect', value: antara.architect, mobile: false },
    { label: 'Status', value: antara.completion, mobile: true },
    { label: 'RERA', value: 'Reg. No. [—]', mobile: true },
  ];

  return (
    <section className={styles.section} aria-labelledby="signature-heading">
      <div className={styles.grid}>
        <ParallaxFrame className={styles.mediaCol} intensity={10}>
          <Image
            src={mainImg.src}
            alt={mainImg.alt}
            fill
            sizes="(min-width:1280px) 817px, 100vw"
            style={{ objectFit: 'cover', objectPosition: '50% 55%' }}
          />
        </ParallaxFrame>

        <div className={styles.textCol}>
          <DatumReveal num={signature.num} label={signature.label} />
          <h2 id="signature-heading" className={styles.name}>
            <LineReveal>{signature.name}</LineReveal>
          </h2>
          <FadeRise delay={0.08}>
            <p className={styles.quote}>{signature.quote}</p>
          </FadeRise>

          <FadeRise delay={0.14} className={styles.insetRow}>
            <div className={styles.insetImg}>
              <Image
                src={insetImg.src}
                alt={insetImg.alt}
                fill
                sizes="200px"
                style={{ objectFit: 'cover', objectPosition: '60% 50%' }}
              />
            </div>
            <span className={styles.insetCaption}>{signature.insetCaption}</span>
          </FadeRise>

          <FadeRise delay={0.2}>
            <dl className={styles.facts}>
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className={`${styles.factRow} ${fact.mobile ? '' : styles.factMobileHide}`.trim()}
                >
                  <dt className={styles.factLabel}>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </FadeRise>

          <FadeRise delay={0.25} className={styles.actions}>
            <Button
              href="/developments/antara"
              variant="primary"
              className={styles.primaryAction}
            >
              {signature.primaryCta}
            </Button>
            <Button href="/developments/antara#plans" variant="text">
              {signature.secondaryCta}
            </Button>
          </FadeRise>

          <p className={styles.note}>{brand.fictionalNote}</p>
        </div>
      </div>
    </section>
  );
}
