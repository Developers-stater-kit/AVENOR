'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { m, useScroll, useTransform } from 'motion/react';
import { CITIES, SITE_CONTENT, getDevelopmentBySlug, getImageById } from '@/utils/data-content';
import { Fade, Lines } from '@/components/motion/Reveal';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Button } from '@/components/ui/Button';
import { StatusTag } from '@/components/ui/StatusTag';
import { DragGallery } from '@/components/ui/DragGallery';
import styles from './Featured.module.css';

export function Featured() {
  const { featured: c } = SITE_CONTENT;
  const dev = getDevelopmentBySlug(c.slug)!;
  const city = CITIES.find((x) => x.slug === dev.citySlug);
  const img = getImageById('IMG-13');
  const reduced = useAppReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start start', 'end end'] });

  const r = reduced ? 0 : 1;
  // Starting window: a landscape opening on wide screens, a portrait one on phones.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  const [insetY, insetX] = narrow ? [20, 12] : [18, 30];
  // Function form: computed per frame in JS (clip-path strings misbehave on the native scroll timeline).
  const clip = useTransform(scrollYProgress, (p) => {
    const t = Math.min(1, Math.max(0, p / 0.62));
    const k = (1 - t) * r;
    const y = (insetY * k).toFixed(3);
    const x = (insetX * k).toFixed(3);
    return `inset(${y}% ${x}% ${y}% ${x}%)`;
  });
  const imgScale = useTransform(scrollYProgress, [0, 0.62], [1 + 0.12 * r, 1]);
  const leftX = useTransform(scrollYProgress, [0, 0.62], ['0vw', `${-24 * r}vw`]);
  const rightX = useTransform(scrollYProgress, [0, 0.62], ['0vw', `${24 * r}vw`]);
  const textOpacity = useTransform(scrollYProgress, [0.5, 0.75], [1, 0]);
  const capOpacity = useTransform(scrollYProgress, [0.55, 0.7], [0, 1]);

  const facts = dev.facts.filter((f) => ['Homes', 'Carpet area', 'Completion', 'Architect', 'RERA'].includes(f.label));

  return (
    <section className={`${styles.section} surface-olive`} data-surface="dark" aria-labelledby="featured-title">
      <div className={`wrap ${styles.labelWrap}`}>
        <SectionLabel num={c.num} label={c.label} />
      </div>

      <div ref={stageRef} className={styles.stage}>
        <div className={styles.sticky}>
          <m.div className={styles.frame} style={{ clipPath: clip }}>
            <m.div className={styles.frameImg} style={{ scale: imgScale }}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="100vw"
                style={{ objectFit: 'cover', objectPosition: img.objectPosition }}
              />
            </m.div>
            <div className={styles.frameShade} aria-hidden="true" />
          </m.div>

          <m.h2 id="featured-title" className={`t-hero ${styles.split}`} style={{ opacity: textOpacity }}>
            <m.span className={styles.splitLeft} style={{ x: leftX }}>
              The space
            </m.span>
            <m.span className={`${styles.splitRight} t-italic`} style={{ x: rightX }}>
              between.
            </m.span>
          </m.h2>

          <m.p className={`t-mono ${styles.frameCaption}`} style={{ opacity: capOpacity }}>
            {img.caption} · Concept visualisation
          </m.p>
        </div>
      </div>

      <div className={`wrap ${styles.content}`}>
        <div className={styles.intro}>
          <span className="t-meta accent">{c.kicker}</span>
          <Lines as="h3" className={`t-detail ${styles.name}`} lines={[dev.name]} />
          <Fade>
            <p className={`t-lead ${styles.body}`}>{c.body}</p>
          </Fade>
          <Fade className={styles.actions} delay={0.1}>
            <Button href={`/developments/${dev.slug}`} variant="solid">
              {c.primaryCta}
            </Button>
            <Button href="/contact" variant="text">
              {c.secondaryCta}
            </Button>
          </Fade>
        </div>

        <Fade className={styles.factsCol} delay={0.1}>
          <div className={styles.factsHead}>
            <StatusTag status={dev.status} label={dev.statusLabel} />
            {city ? <span className="t-mono muted">{city.coordLabel}</span> : null}
          </div>
          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt>Type</dt>
              <dd>{dev.type}</dd>
            </div>
            {facts.map((f) => (
              <div key={f.label} className={styles.fact}>
                <dt>{f.label}</dt>
                <dd className={f.value.includes('[') ? styles.placeholder : undefined}>{f.value}</dd>
              </div>
            ))}
          </dl>
          <ul className={styles.features}>
            {dev.features.map((f) => (
              <li key={f.title}>
                <span className="t-num">{f.numeral.replace('.', '')}</span>
                <span>{f.title}</span>
              </li>
            ))}
          </ul>
        </Fade>
      </div>

      <div className={styles.galleryWrap}>
        <DragGallery imageIds={c.galleryIds} label={`${dev.name} gallery`} />
      </div>
    </section>
  );
}
