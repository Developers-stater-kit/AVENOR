'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { m, AnimatePresence } from 'motion/react';
import { DEVELOPMENTS, SITE_CONTENT, getImageById } from '@/utils/data-content';
import { Container } from '@/components/layout/Container';
import { DatumReveal, LineReveal } from '@/components/motion/Reveal';
import { StatusTag } from '@/components/ui/StatusTag';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import styles from './DevelopmentsIndex.module.css';

const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function DevelopmentsIndex() {
  const reduced = useAppReducedMotion();
  const { developmentsSection, brand } = SITE_CONTENT;
  const [filter, setFilter] = useState<string>('all');
  const [activeSlug, setActiveSlug] = useState<string>(DEVELOPMENTS[0]?.slug ?? 'antara');

  const filtered = useMemo(() => {
    if (filter === 'all') return DEVELOPMENTS;
    if (filter === 'completed') {
      return DEVELOPMENTS.filter((d) => d.status === 'completed' || d.status === 'ready');
    }
    return DEVELOPMENTS.filter((d) => d.status === filter);
  }, [filter]);

  const activeIndex = Math.max(
    0,
    filtered.findIndex((d) => d.slug === activeSlug),
  );
  const activeDev = filtered[activeIndex] ?? DEVELOPMENTS[0]!;
  const previewImg = getImageById(activeDev.cardImageId);

  return (
    <section className={styles.section} aria-labelledby="selected-dev-heading">
      <Container>
        <DatumReveal num={developmentsSection.num} label={developmentsSection.label} />

        <div className={styles.headingRow}>
          <h2 id="selected-dev-heading" className={`${styles.heading} t-h2`}>
            <LineReveal>{developmentsSection.heading}</LineReveal>
          </h2>

          <div className={styles.tabs} role="tablist" aria-label="Filter developments">
            {developmentsSection.tabs.map((tab) => {
              const isSelected = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  style={{ position: 'relative', borderBottomColor: 'transparent' }}
                  className={`${styles.tabBtn} ${isSelected ? styles.tabActive : ''}`.trim()}
                  onClick={() => setFilter(tab.key)}
                >
                  {tab.label}
                  {isSelected ? (
                    <m.span
                      layoutId="dev-tab-line"
                      transition={{ duration: reduced ? 0 : 0.32, ease: SETTLE }}
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: '1px',
                        backgroundColor: 'var(--color-carbon)',
                      }}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop interactive architectural portfolio index */}
        <div className={styles.layout}>
          <div className={styles.indexList}>
            {filtered.map((dev, idx) => {
              const isActive = dev.slug === activeDev.slug;
              return (
                <m.div
                  key={dev.slug}
                  layout="position"
                  initial={reduced ? false : { opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.08 }}
                  transition={{ duration: reduced ? 0 : 0.5, delay: idx * 0.04, ease: SETTLE }}
                >
                  <Link
                    href={`/developments/${dev.slug}`}
                    className={`${styles.rowLink} ${isActive ? styles.rowActive : ''}`.trim()}
                    onMouseEnter={() => setActiveSlug(dev.slug)}
                    onFocus={() => setActiveSlug(dev.slug)}
                  >
                    <span className={styles.rowNum}>{dev.id}</span>
                    <span className={styles.rowName}>{dev.name}</span>
                    <span className={styles.rowCity}>{dev.city}</span>
                    <StatusTag status={dev.status} label={dev.statusLabel} />
                    <Icon name="arrow" size={20} className={styles.rowArrow} />
                  </Link>
                </m.div>
              );
            })}
          </div>

          <div className={styles.previewCol}>
            <div className={styles.previewFrame}>
              <AnimatePresence mode="wait">
                <m.div
                  key={activeDev.slug}
                  initial={
                    reduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 1.06, y: 12 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: reduced ? 0.14 : 0.42, ease: SETTLE }}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <Image
                    src={previewImg.src}
                    alt={previewImg.alt}
                    fill
                    sizes="(min-width:1280px) 411px, 100vw"
                    style={{ objectFit: 'cover', objectPosition: activeDev.indexObjectPosition }}
                  />
                </m.div>
              </AnimatePresence>

              {/* Subtle tabular index plate */}
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  right: 12,
                  bottom: 12,
                  zIndex: 2,
                  padding: '4px 8px',
                  backgroundColor: 'var(--tag-bg)',
                  color: 'var(--color-porcelain)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  fontVariantNumeric: 'tabular-nums lining-nums',
                }}
              >
                {String(activeIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
              </span>
            </div>
            <div className={styles.captionRow}>
              <AnimatePresence mode="wait">
                <m.span
                  key={`${activeDev.slug}-type`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.22, ease: SETTLE }}
                >
                  {activeDev.type}
                </m.span>
              </AnimatePresence>
              <span>{brand.fictionalNote}</span>
            </div>
          </div>
        </div>

        {/* Mobile chips + smooth accordion rows */}
        <div className={styles.mobileChips} role="tablist" aria-label="Filter developments mobile">
          {developmentsSection.tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={filter === tab.key}
              className={`${styles.chip} ${filter === tab.key ? styles.chipActive : ''}`.trim()}
              onClick={() => setFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className={styles.mobileList}>
          {filtered.map((dev) => {
            const isOpen = dev.slug === activeDev.slug;
            const devImg = getImageById(dev.cardImageId);
            return (
              <div key={dev.slug} className={styles.mobileRow}>
                <button
                  type="button"
                  className={styles.mobileToggle}
                  aria-expanded={isOpen}
                  onClick={() => setActiveSlug(dev.slug)}
                >
                  <span className={styles.mobileRowName}>{dev.name}</span>
                  <span className={styles.mobileRowCity}>{dev.city}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <m.div
                      key={`${dev.slug}-panel`}
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: reduced ? 0.12 : 0.3, ease: SETTLE }}
                      className={styles.mobilePanel}
                    >
                      <div className={styles.mobileImg}>
                        <Image
                          src={devImg.src}
                          alt={devImg.alt}
                          fill
                          sizes="100vw"
                          style={{ objectFit: 'cover', objectPosition: dev.indexObjectPosition }}
                        />
                      </div>
                      <div className={styles.mobileMeta}>
                        <span>{dev.type}</span>
                        <StatusTag status={dev.status} label={dev.statusLabel} />
                      </div>
                      <Button href={`/developments/${dev.slug}`} variant="text">
                        Explore {dev.name}
                      </Button>
                    </m.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className={styles.allLinkWrap}>
          <Button href="/developments" variant="text">
            {developmentsSection.allLink}
          </Button>
        </div>
      </Container>
    </section>
  );
}
