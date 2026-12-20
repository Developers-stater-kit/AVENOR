'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, m, useScroll, useTransform } from 'motion/react';
import { CITIES, SITE_CONTENT, getImageById, type Development } from '@/utils/data-content';
import { useStageReady } from '@/components/motion/Stage';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import { EASE_SETTLE, Fade, Lines } from '@/components/motion/Reveal';
import { TLink } from '@/components/motion/Transition';
import { StatusTag } from '@/components/ui/StatusTag';
import { DragGallery } from '@/components/ui/DragGallery';
import { Lightbox } from './Lightbox';
import styles from './Detail.module.css';

/** Images that show materials or method rather than this building itself. */
const STUDY_IDS = new Set(['IMG-07', 'IMG-08', 'IMG-11', 'IMG-12']);
export const studyNote = (id: string) => (STUDY_IDS.has(id) ? SITE_CONTENT.developmentDetail.studyNote : null);

/* ── Hero ─────────────────────────────────────────────── */
export function DetailHero({ dev }: { dev: Development }) {
  const img = getImageById(dev.heroImageId);
  const city = CITIES.find((c) => c.slug === dev.citySlug);
  const ready = useStageReady();
  const reduced = useAppReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '18%']);
  const shade = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 0.5]);

  return (
    <section ref={ref} className={`${styles.hero} surface-ink`} data-surface="dark" aria-labelledby="dev-title">
      <m.div className={styles.heroMedia} style={{ y }}>
        <m.div
          className={styles.heroScale}
          initial={false}
          animate={{ scale: ready || reduced ? 1 : 1.1 }}
          transition={{ duration: 2.2, ease: EASE_SETTLE }}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            priority
            quality={85}
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: dev.detailObjectPosition }}
          />
        </m.div>
      </m.div>
      <div className={styles.heroGrade} aria-hidden="true" />
      <m.div className={styles.heroShade} style={{ opacity: shade }} aria-hidden="true" />

      <div className={`wrap ${styles.heroInner}`}>
        <Fade trigger="stage" delay={0.1} className={styles.heroTop}>
          <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <TLink href="/developments" className="u-link">
              Developments
            </TLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{dev.name}</span>
          </nav>
          <span className="t-mono">{SITE_CONTENT.developmentDetail.conceptNote}</span>
        </Fade>

        <div className={styles.heroBottom}>
          <div className={styles.heroTitleCol}>
            <Fade trigger="stage" delay={0.2}>
              <span className={`t-mono ${styles.heroNum}`}>
                {dev.id} — {dev.city}
              </span>
            </Fade>
            <Lines as="h1" id="dev-title" trigger="stage" delay={0.15} duration={1.3} className={`t-hero ${styles.heroTitle}`} lines={[dev.name]} />
          </div>
          <Fade trigger="stage" delay={0.45} className={styles.heroMeta}>
            <dl>
              <div>
                <dt>Type</dt>
                <dd>{dev.type}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>
                  <StatusTag status={dev.status} label={dev.statusLabel} />
                </dd>
              </div>
              {city ? (
                <div>
                  <dt>Position</dt>
                  <dd className="t-mono">{city.coordLabel}</dd>
                </div>
              ) : null}
            </dl>
          </Fade>
        </div>
      </div>
    </section>
  );
}

/* ── Local section index ─────────────────────────────── */
export function DetailNav({ sections, name }: { sections: Array<{ id: string; label: string }>; name: string }) {
  const [active, setActive] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [sections]);

  return (
    <nav className={`${styles.localNav} surface-ivory`} data-surface="light" aria-label={`${name} sections`}>
      <div className={`wrap ${styles.localInner}`}>
        <span className={styles.localName}>{name}</span>
        <ul className={styles.localList}>
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={`${styles.localLink} ${active === s.id ? styles.localOn : ''}`} aria-current={active === s.id ? 'true' : undefined}>
                <span className="t-mono">{String(i + 1).padStart(2, '0')}</span>
                {s.label}
                {active === s.id ? <m.span layoutId="local-nav" className={styles.localLine} transition={{ duration: 0.5, ease: EASE_SETTLE }} /> : null}
              </a>
            </li>
          ))}
        </ul>
        <a href="#enquire" className={styles.localCta}>
          {SITE_CONTENT.developmentDetail.visitCta}
        </a>
      </div>
    </nav>
  );
}

/* ── Gallery with lightbox ───────────────────────────── */
export function DetailGallery({ dev }: { dev: Development }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <DragGallery imageIds={dev.gallery} label={`${dev.name} gallery`} onOpen={setOpen} noteFor={studyNote} />
      <AnimatePresence>
        {open !== null ? (
          <Lightbox
            key="lightbox"
            title={dev.name}
            imageIds={dev.gallery}
            index={open}
            onIndex={setOpen}
            onClose={() => setOpen(null)}
            noteFor={studyNote}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}

/* ── Next development ───────────────────────────────── */
export function NextDevelopment({ dev }: { dev: Development }) {
  const img = getImageById(dev.heroImageId);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useAppReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const clip = useTransform(scrollYProgress, (p) => {
    const k = reduced ? 0 : 1 - Math.min(1, p / 0.85);
    return `inset(${(14 * k).toFixed(2)}% ${(10 * k).toFixed(2)}% 0% ${(10 * k).toFixed(2)}%)`;
  });

  return (
    <section className={`${styles.next} surface-ink`} data-surface="dark" aria-label={SITE_CONTENT.developmentDetail.nextLabel}>
      <TLink href={`/developments/${dev.slug}`} className={styles.nextLink} expandFrom={() => imgRef.current} data-cursor="Next">
        <div ref={ref} className={styles.nextStage}>
          <m.div className={styles.nextMedia} style={{ clipPath: clip }}>
            <Image
              ref={(el) => {
                imgRef.current = el;
              }}
              src={img.src}
              alt=""
              fill
              sizes="100vw"
              style={{ objectFit: 'cover', objectPosition: dev.detailObjectPosition }}
            />
            <span className={styles.nextGrade} aria-hidden="true" />
          </m.div>
          <div className={`wrap ${styles.nextText}`}>
            <span className="t-meta">{SITE_CONTENT.developmentDetail.nextLabel}</span>
            <span className={`t-hero ${styles.nextName}`}>{dev.name}</span>
            <span className={styles.nextMeta}>
              {dev.city} · {dev.statusLabel}
              <span className={styles.nextArrow} aria-hidden="true" />
            </span>
          </div>
        </div>
      </TLink>
    </section>
  );
}
