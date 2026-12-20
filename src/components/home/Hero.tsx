'use client';

import React, { useRef } from 'react';
import { getImageProps } from 'next/image';
import { m, useScroll, useTransform } from 'motion/react';
import { SITE_CONTENT, getImageById } from '@/utils/data-content';
import { useStageReady } from '@/components/motion/Stage';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import { TLink } from '@/components/motion/Transition';
import { EASE_CURTAIN, EASE_SETTLE } from '@/components/motion/Reveal';
import styles from './Hero.module.css';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useStageReady();
  const reduced = useAppReducedMotion();
  const { hero } = SITE_CONTENT;
  const desktop = getImageById('IMG-01');
  const mobile = getImageById('IMG-01-M');

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '22%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.12]);
  const shade = useTransform(scrollYProgress, [0, 0.9], [0, 0.65]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '-38%']);
  const textOpacity = useTransform(scrollYProgress, [0.35, 0.8], [1, 0]);

  const common = { alt: desktop.alt, sizes: '100vw', priority: true, quality: 82 };
  const {
    props: { srcSet: desktopSet, ...imgProps },
  } = getImageProps({ ...common, src: desktop.src, width: desktop.width, height: desktop.height });
  const {
    props: { srcSet: mobileSet },
  } = getImageProps({ ...common, src: mobile.src, width: mobile.width, height: mobile.height });

  const show = (delay: number, y = 18) => ({
    initial: { opacity: 0, y },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 1.1, delay, ease: EASE_SETTLE },
  });

  const line = (i: number) => ({
    initial: { y: '108%', fontWeight: 160 },
    animate: ready ? { y: '0%', fontWeight: 300 } : { y: '108%', fontWeight: 160 },
    transition: {
      y: { duration: 1.35, delay: 0.55 + i * 0.13, ease: EASE_SETTLE },
      fontWeight: { duration: 2.2, delay: 0.7 + i * 0.13, ease: EASE_SETTLE },
    },
  });

  return (
    <section ref={ref} className={`${styles.hero} surface-ink`} data-surface="dark" aria-labelledby="hero-title">
      <m.div className={styles.media} style={{ y: imgY, scale: imgScale }} data-intro-media>
        <m.div
          className={styles.mediaInner}
          initial={{ scale: 1.16 }}
          animate={{ scale: ready ? 1 : 1.16 }}
          transition={{ duration: 2.4, ease: EASE_SETTLE }}
        >
          <picture>
            <source media="(max-width: 767px)" srcSet={mobileSet} />
            <source media="(min-width: 768px)" srcSet={desktopSet} />
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <img {...imgProps} className={styles.img} fetchPriority="high" />
          </picture>
        </m.div>
        <div className={styles.grade} aria-hidden="true" />
        <m.div className={styles.shade} style={{ opacity: shade }} aria-hidden="true" />
      </m.div>

      <m.div className={`wrap ${styles.content}`} style={{ y: textY, opacity: textOpacity }}>
        <div className={styles.topRow}>
          <m.span className="t-meta" {...show(0.9, 0)}>
            {hero.eyebrow}
          </m.span>
          <m.span className={`t-mono ${styles.coord}`} {...show(1.0, 0)}>
            {hero.flagshipCoord}
          </m.span>
        </div>

        <div className={styles.main}>
          <h1 id="hero-title" className={`t-hero ${styles.title}`} aria-label="Measured, then built.">
            <span className="line-mask" aria-hidden="true">
              <m.span className={styles.titleLine} {...line(0)}>
                {hero.headlineLine1}
              </m.span>
            </span>
            <span className="line-mask" aria-hidden="true">
              <m.span className={`${styles.titleLine} ${styles.indent}`} {...line(1)}>
                {hero.headlineLine2a} <span className="t-italic">{hero.headlineLine2b}</span>
              </m.span>
            </span>
          </h1>

          <m.div className={styles.side} {...show(1.15)}>
            <p className={`t-lead ${styles.lead}`}>{hero.lead}</p>
            <div className={styles.actions}>
              <TLink href="/developments" className={styles.primary}>
                <span>{hero.primaryCta}</span>
                <span className={styles.arrow} aria-hidden="true" />
              </TLink>
              <TLink href="/contact" className={`${styles.secondary} u-link-static`}>
                {hero.secondaryCta}
              </TLink>
            </div>
          </m.div>
        </div>

        <div className={styles.strip}>
          <m.span
            className={styles.stripRule}
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: ready ? 1 : 0 }}
            transition={{ duration: 1.6, delay: 0.9, ease: EASE_CURTAIN }}
          />
          <m.div className={styles.stripInner} {...show(1.35, 10)}>
            <span className={`t-meta ${styles.flag}`}>
              <span className={styles.flagNum}>01</span> {hero.flagshipLabel}
            </span>
            <span className={styles.flagName}>{hero.flagshipName}</span>
            <span className={styles.flagMeta}>{hero.flagshipMeta}</span>
            <span className={styles.status}>
              <span className={styles.statusDot} aria-hidden="true" />
              {hero.flagshipStatus}
            </span>
            <TLink href="/developments/antara" className={`${styles.flagLink} u-link`}>
              Explore Antara
            </TLink>
            <span className={styles.scrollCue} aria-hidden="true">
              <span>{hero.scrollCue}</span>
              <span className={styles.scrollLine} />
            </span>
          </m.div>
        </div>
      </m.div>
    </section>
  );
}
