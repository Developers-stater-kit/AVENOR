'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { getImageProps } from 'next/image';
import { m, useScroll, useSpring, useTransform } from 'motion/react';
import { SITE_CONTENT, getImageById } from '@/utils/data-content';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { StatusTag } from '@/components/ui/StatusTag';
import { Icon } from '@/components/ui/Icon';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import styles from './Hero.module.css';

const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useAppReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const { hero } = SITE_CONTENT;
  const desktopImg = getImageById('IMG-01');
  const mobileImg = getImageById('IMG-01-M');

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 28, restDelta: 0.001 });
  const imgY = useTransform(smooth, [0, 1], ['0%', '16%']);
  const imgScale = useTransform(smooth, [0, 1], [1.0, 1.08]);
  const textY = useTransform(smooth, [0, 1], ['0%', '-10%']);

  const parallaxOn = isDesktop && !reduced;

  const common = { alt: desktopImg.alt, sizes: '100vw', priority: true };
  const {
    props: { srcSet: desktopSrcSet, ...restDesktop },
  } = getImageProps({ ...common, src: desktopImg.src, width: desktopImg.width, height: desktopImg.height });
  const {
    props: { srcSet: mobileSrcSet },
  } = getImageProps({ ...common, src: mobileImg.src, width: mobileImg.width, height: mobileImg.height });

  return (
    <section ref={sectionRef} className={styles.hero} aria-label="Introduction">
      <div className={styles.mediaWrap}>
        <m.div
          style={{
            position: 'absolute',
            inset: 0,
            y: parallaxOn ? imgY : 0,
            scale: parallaxOn ? imgScale : 1,
            willChange: parallaxOn ? 'transform' : 'auto',
          }}
          initial={reduced ? false : { scale: 1.06 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 1.15, ease: SETTLE }}
        >
          <picture>
            <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
            <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
            <img {...restDesktop} alt={desktopImg.alt} className={styles.mediaImg} fetchPriority="high" />
          </picture>
        </m.div>

        <span className={styles.counterPos} aria-hidden="true">
          {hero.counter}
        </span>
      </div>

      {/* Connected architectural drafting line directly beneath hero media */}
      <m.span
        aria-hidden="true"
        style={{
          display: 'block',
          height: '1px',
          backgroundColor: 'var(--color-travertine)',
          transformOrigin: 'center center',
        }}
        initial={reduced ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: SETTLE }}
      />

      <Container>
        <m.div
          className={styles.textBlock}
          style={{ y: parallaxOn ? textY : 0, willChange: parallaxOn ? 'transform' : 'auto' }}
        >
          <h1 className={`${styles.headline} t-display`}>
            <span className={styles.headlineLine}>
              <m.span
                className={styles.headlineInner}
                initial={reduced ? false : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.14, ease: SETTLE }}
              >
                {hero.headlineLine1}
              </m.span>
            </span>
            <span className={styles.headlineLine}>
              <m.span
                className={styles.headlineInner}
                initial={reduced ? false : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.26, ease: SETTLE }}
              >
                {hero.headlineLine2}
              </m.span>
            </span>
          </h1>

          <m.div
            className={styles.sideCol}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: SETTLE }}
          >
            <p className={`t-lead ${styles.leadDesktop}`}>{hero.lead}</p>
            <p className={`t-lead ${styles.leadMobile}`}>{hero.leadMobile}</p>
            <div className={styles.actions}>
              <Button href="/developments" variant="primary" className={styles.primaryAction}>
                {hero.primaryCta}
              </Button>
              <Button href="#enquire" variant="text" className={styles.secondaryAction}>
                {hero.secondaryCta}
              </Button>
            </div>
          </m.div>
        </m.div>

        <m.div
          className={styles.indexStrip}
          style={{ position: 'relative', borderTopColor: 'transparent' }}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.56, ease: SETTLE }}
        >
          <m.span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '1px',
              backgroundColor: 'var(--color-carbon)',
              transformOrigin: 'left center',
            }}
            initial={reduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.75, delay: 0.5, ease: SETTLE }}
          />
          <span className={styles.idxFlag}>{hero.indexLabel}</span>
          <span className={styles.idxMeta}>{hero.indexMeta}</span>
          <div className={styles.idxStatus}>
            <StatusTag status="under-construction" label="Under construction" />
          </div>
          <Link href="/developments/antara" className={styles.idxCta}>
            <span>{hero.indexCta}</span>
            <Icon name="arrow" size={16} />
          </Link>
        </m.div>

        <Link href="/developments/antara" className={styles.indexMobileRow}>
          <span>{hero.indexMobile}</span>
          <Icon name="arrow" size={16} />
        </Link>
      </Container>
    </section>
  );
}
