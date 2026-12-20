'use client';

import React, { useRef } from 'react';
import { getImageProps } from 'next/image';
import { m, useScroll, useTransform } from 'motion/react';
import { SITE_CONTENT, getImageById } from '@/utils/data-content';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import { TLink } from '@/components/motion/Transition';
import styles from './Hero.module.css';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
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

  // The entrance is CSS keyframes held by html[data-intro='play'] (set before first paint),
  // so it never waits on hydration: on a return visit the text starts with the first frame.
  const show = (delay: number, rise = true) => ({
    className: rise ? styles.in : styles.inFade,
    style: { ['--d' as string]: `${delay}s` },
  });
  const line = (i: number) => ({ ['--d' as string]: `${0.55 + i * 0.13}s` });

  return (
    <section ref={ref} className={`${styles.hero} surface-ink`} data-surface="dark" aria-labelledby="hero-title">
      <m.div className={styles.media} style={{ y: imgY, scale: imgScale }} data-intro-media>
        <div className={styles.mediaInner}>
          <picture>
            <source media="(max-width: 767px)" srcSet={mobileSet} />
            <source media="(min-width: 768px)" srcSet={desktopSet} />
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <img {...imgProps} className={styles.img} fetchPriority="high" />
          </picture>
        </div>
        <div className={styles.grade} aria-hidden="true" />
        <m.div className={styles.shade} style={{ opacity: shade }} aria-hidden="true" />
      </m.div>

      <m.div className={`wrap ${styles.content}`} style={{ y: textY, opacity: textOpacity }}>
        <div className={styles.topRow}>
          <span className={`t-meta ${styles.inFade}`} style={show(0.5, false).style}>
            {hero.eyebrow}
          </span>
          <span className={`t-mono ${styles.coord} ${styles.inFade}`} style={show(0.6, false).style}>
            {hero.flagshipCoord}
          </span>
        </div>

        <div className={styles.main}>
          <h1 id="hero-title" className={`t-hero ${styles.title}`} aria-label="Measured, then built.">
            <span className="line-mask" aria-hidden="true">
              <span className={styles.titleLine} style={line(0)}>
                {hero.headlineLine1}
              </span>
            </span>
            <span className="line-mask" aria-hidden="true">
              <span className={`${styles.titleLine} ${styles.indent}`} style={line(1)}>
                {hero.headlineLine2a} <span className="t-italic">{hero.headlineLine2b}</span>
              </span>
            </span>
          </h1>

          <div className={`${styles.side} ${show(0.7).className}`} style={show(0.7).style}>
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
          </div>
        </div>

        <div className={styles.strip}>
          <span className={styles.stripRule} aria-hidden="true" />
          <div className={`${styles.stripInner} ${styles.in}`} style={show(1.2).style}>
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
          </div>
        </div>
      </m.div>
    </section>
  );
}
