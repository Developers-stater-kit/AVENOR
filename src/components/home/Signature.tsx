'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, m, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react';
import { SITE_CONTENT, getDevelopmentBySlug, getImageById, type Development } from '@/utils/data-content';
import { TLink } from '@/components/motion/Transition';
import { EASE_SETTLE } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { StatusTag } from '@/components/ui/StatusTag';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import styles from './Signature.module.css';

function windowFor(i: number, n: number): [number, number] {
  // Holds between each wipe so every building gets its moment.
  const span = 0.8 / (n - 1);
  const start = 0.1 + (i - 1) * span;
  return [start, start + span * 0.72];
}

function Layer({
  dev,
  index,
  count,
  progress,
}: {
  dev: Development;
  index: number;
  count: number;
  progress: MotionValue<number>;
}) {
  const img = getImageById(dev.heroImageId);
  // Ranges must stay within [0, 1] (they may run on the native scroll timeline).
  const [a, b] = index === 0 ? [0, 0.001] : windowFor(index, count);
  const nextWin = index < count - 1 ? windowFor(index + 1, count) : ([0.999, 1] as [number, number]);

  // Function form: computed per frame in JS (clip-path strings misbehave on the native scroll timeline).
  const clip = useTransform(progress, (p) => {
    const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
    const eased = 1 - Math.pow(1 - t, 3);
    return `inset(${(100 * (1 - eased)).toFixed(3)}% 0% 0% 0%)`;
  });
  const scaleIn = useTransform(progress, [a, b], [1.25, 1.02]);
  const scaleOut = useTransform(progress, nextWin, index < count - 1 ? [1.02, 1.12] : [1.02, 1.02]);
  const dim = useTransform(progress, nextWin, index < count - 1 ? [0, 0.55] : [0, 0]);

  return (
    <m.div className={styles.layer} data-layer={index} style={{ clipPath: index === 0 ? undefined : clip, zIndex: index }}>
      <m.div className={styles.layerScale} style={{ scale: index === 0 ? scaleOut : scaleIn }}>
        <m.div className={styles.layerScale} style={{ scale: index === 0 ? 1 : scaleOut }}>
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(min-width: 1024px) 62vw, 100vw"
            style={{ objectFit: 'cover', objectPosition: dev.detailObjectPosition }}
          />
        </m.div>
      </m.div>
      <m.div className={styles.dim} style={{ opacity: dim }} aria-hidden="true" />
    </m.div>
  );
}

export function Signature() {
  const { signature: c } = SITE_CONTENT;
  const devs = c.slugs.map((s) => getDevelopmentBySlug(s)).filter(Boolean) as Development[];
  const n = devs.length;
  const ref = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const reduced = useAppReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const bar = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    let idx = 0;
    for (let i = 1; i < n; i++) {
      const [s, e] = windowFor(i, n);
      if (p >= s + (e - s) * 0.5) idx = i;
    }
    setActive((prev) => (prev === idx ? prev : idx));
  });

  const dev = devs[active]!;
  const href = `/developments/${dev.slug}`;
  const expandFrom = () =>
    stackRef.current?.querySelector<HTMLImageElement>(`[data-layer="${active}"] img`) ?? null;

  return (
    <section
      ref={ref}
      className={`${styles.section} surface-charcoal`}
      data-surface="dark"
      style={{ height: `${n * 100 + 70}vh` }}
      aria-labelledby="signature-title"
    >
      <div className={styles.sticky}>
        <div className={styles.panel}>
          <div className={styles.panelTop}>
            <SectionLabel num={c.num} label={c.label} />
            <h2 id="signature-title" className={`t-h4 ${styles.heading}`}>
              {c.heading}
            </h2>
          </div>

          <ol className={styles.index} aria-label="Signature developments">
            {devs.map((d, i) => (
              <li key={d.slug} className={i === active ? styles.indexActive : undefined}>
                <span className="t-mono">{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.indexName}>{d.name}</span>
                <span className={styles.indexCity}>{d.city}</span>
              </li>
            ))}
          </ol>

          <div className={styles.active} aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              <m.div
                key={dev.slug}
                className={styles.activeInner}
                initial={reduced ? { opacity: 0 } : { opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 1 }}
              >
                <span className="line-mask">
                  <m.span
                    className={`t-detail ${styles.name}`}
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '-105%' }}
                    transition={{ duration: 0.9, ease: EASE_SETTLE }}
                  >
                    {dev.name}
                  </m.span>
                </span>
                <m.div
                  className={styles.meta}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2, ease: EASE_SETTLE } }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                >
                  <span className={styles.city}>
                    {dev.city} · {dev.type}
                  </span>
                  <StatusTag status={dev.status} label={dev.statusLabel} />
                  <p className={`t-body muted ${styles.standfirst}`}>{dev.standfirst}</p>
                </m.div>
              </m.div>
            </AnimatePresence>
            <TLink href={href} className={styles.cta} expandFrom={expandFrom}>
              <span>{c.cta}</span>
              <span className={styles.ctaArrow} aria-hidden="true" />
            </TLink>
          </div>
        </div>

        <TLink
          href={href}
          className={styles.stack}
          expandFrom={expandFrom}
          data-cursor="View"
          aria-label={`View ${dev.name}, ${dev.city}`}
          tabIndex={-1}
        >
          <div ref={stackRef} className={styles.stackInner}>
            {devs.map((d, i) => (
              <Layer key={d.slug} dev={d} index={i} count={n} progress={scrollYProgress} />
            ))}
          </div>
          <div className={styles.progress} aria-hidden="true">
            <span className="t-mono">
              {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </span>
            <span className={styles.track}>
              <m.span className={styles.trackFill} style={{ scaleX: bar }} />
            </span>
          </div>
        </TLink>
      </div>
    </section>
  );
}
