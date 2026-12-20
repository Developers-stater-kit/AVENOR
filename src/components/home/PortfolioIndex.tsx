'use client';

import React, { useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, LayoutGroup, m, useMotionValue, useSpring } from 'motion/react';
import { DEVELOPMENTS, SITE_CONTENT, getImageById, type Development } from '@/utils/data-content';
import { TLink } from '@/components/motion/Transition';
import { EASE_CURTAIN, EASE_SETTLE, Words, Fade } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { StatusTag } from '@/components/ui/StatusTag';
import { Button } from '@/components/ui/Button';
import styles from './PortfolioIndex.module.css';

function matches(dev: Development, key: string) {
  if (key === 'all') return true;
  if (key === 'completed') return dev.status === 'completed' || dev.status === 'ready';
  return dev.status === key;
}

export function PortfolioIndex() {
  const { portfolio: c } = SITE_CONTENT;
  const [filter, setFilter] = useState('all');
  const [hovered, setHovered] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previewImgRef = useRef<HTMLImageElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 24, mass: 0.7 });
  const sy = useSpring(y, { stiffness: 180, damping: 24, mass: 0.7 });

  const list = useMemo(() => DEVELOPMENTS.filter((d) => matches(d, filter)), [filter]);
  const counts = useMemo(
    () => Object.fromEntries(c.tabs.map((t) => [t.key, DEVELOPMENTS.filter((d) => matches(d, t.key)).length])),
    [c.tabs],
  );

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !listRef.current) return;
    const r = listRef.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  const hoveredDev = hovered ? DEVELOPMENTS.find((d) => d.slug === hovered) : null;
  const hoveredImg = hoveredDev ? getImageById(hoveredDev.cardImageId) : null;

  return (
    <section className={`${styles.section} surface-ivory`} data-surface="light" aria-labelledby="portfolio-title">
      <div className="wrap">
        <SectionLabel num={c.num} label={c.label} />

        <div className={styles.head}>
          <Words as="h2" text={c.heading} className={`t-h2 ${styles.title}`} italicWords={['full']} />
          <Fade className={styles.headSide}>
            <p className="t-body muted">{c.intro}</p>
          </Fade>
        </div>

        <div className={styles.tabs} role="toolbar" aria-label="Filter by status">
          {c.tabs.map((t) => {
            const count = counts[t.key] ?? 0;
            return (
              <button
                key={t.key}
                type="button"
                aria-pressed={filter === t.key}
                disabled={count === 0}
                className={`${styles.tab} ${filter === t.key ? styles.tabActive : ''}`}
                onClick={() => setFilter(t.key)}
              >
                <span>{t.label}</span>
                <sup className="t-mono">{String(count).padStart(2, '0')}</sup>
                {filter === t.key ? (
                  <m.span layoutId="portfolio-tab" className={styles.tabLine} transition={{ duration: 0.6, ease: EASE_SETTLE }} />
                ) : null}
              </button>
            );
          })}
        </div>

        <div
          ref={listRef}
          className={styles.list}
          onPointerMove={onMove}
          onPointerLeave={() => setHovered(null)}
        >
          <div className={styles.headerRow} aria-hidden="true">
            <span>No.</span>
            <span>Development</span>
            <span>City</span>
            <span>Homes</span>
            <span>Status</span>
            <span />
          </div>

          <LayoutGroup>
            <ul>
              <AnimatePresence initial={false}>
                {list.map((dev) => {
                  const thumb = getImageById(dev.cardImageId);
                  return (
                    <m.li
                      key={dev.slug}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.6, ease: EASE_SETTLE }}
                      className={styles.item}
                    >
                      <TLink
                        href={`/developments/${dev.slug}`}
                        className={`${styles.row} ${hovered && hovered !== dev.slug ? styles.rowDim : ''}`}
                        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(dev.slug)}
                        onFocus={() => setHovered(dev.slug)}
                        onBlur={() => setHovered(null)}
                        expandFrom={() => (hovered === dev.slug ? previewImgRef.current : null)}
                        data-cursor="View"
                      >
                        <span className={`t-mono ${styles.num}`}>{dev.id}</span>
                        <span className={styles.thumb} aria-hidden="true">
                          <Image src={thumb.src} alt="" fill sizes="96px" style={{ objectFit: 'cover', objectPosition: dev.indexObjectPosition }} />
                        </span>
                        <span className={styles.name}>{dev.name}</span>
                        <span className={styles.city}>{dev.city}</span>
                        <span className={styles.type}>{dev.type}</span>
                        <span className={styles.status}>
                          <StatusTag status={dev.status} label={dev.statusLabel} />
                        </span>
                        <span className={styles.arrow} aria-hidden="true" />
                      </TLink>
                    </m.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </LayoutGroup>

          {/* Pointer-following preview (fine pointers only, via CSS) */}
          <m.div
            className={styles.preview}
            style={{ x: sx, y: sy }}
            aria-hidden="true"
            animate={{ opacity: hoveredImg ? 1 : 0, scale: hoveredImg ? 1 : 0.85 }}
            transition={{ duration: 0.5, ease: EASE_SETTLE }}
          >
            <AnimatePresence initial={false}>
              {hoveredImg && hoveredDev ? (
                <m.div
                  key={hoveredDev.slug}
                  className={styles.previewImg}
                  initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.25 } }}
                  transition={{ duration: 0.7, ease: EASE_CURTAIN }}
                >
                  <Image
                    ref={(el) => {
                      previewImgRef.current = el;
                    }}
                    src={hoveredImg.src}
                    alt=""
                    fill
                    sizes="320px"
                    style={{ objectFit: 'cover', objectPosition: hoveredDev.indexObjectPosition }}
                  />
                </m.div>
              ) : null}
            </AnimatePresence>
          </m.div>
        </div>

        <div className={styles.foot}>
          <span className="t-mono muted">
            Showing {String(list.length).padStart(2, '0')} of {String(DEVELOPMENTS.length).padStart(2, '0')}
          </span>
          <Button href="/developments" variant="outline">
            {c.allLink}
          </Button>
        </div>
      </div>
    </section>
  );
}
