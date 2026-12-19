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
import styles from './DevelopmentsIndex.module.css';

const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function DevelopmentsIndex() {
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

  const activeDev =
    filtered.find((d) => d.slug === activeSlug) ?? filtered[0] ?? DEVELOPMENTS[0]!;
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
            {developmentsSection.tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={filter === tab.key}
                className={`${styles.tabBtn} ${filter === tab.key ? styles.tabActive : ''}`.trim()}
                onClick={() => setFilter(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop interactive index */}
        <div className={styles.layout}>
          <div className={styles.indexList}>
            {filtered.map((dev, idx) => {
              const isActive = dev.slug === activeDev.slug;
              return (
                <m.div
                  key={dev.slug}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.1 }}
                  transition={{ duration: 0.55, delay: idx * 0.05, ease: SETTLE }}
                  style={{ willChange: 'transform, opacity' }}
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
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: SETTLE }}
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
            </div>
            <div className={styles.captionRow}>
              <span>{activeDev.type}</span>
              <span>{brand.fictionalNote}</span>
            </div>
          </div>
        </div>

        {/* Mobile chips + accordion rows */}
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
                {isOpen ? (
                  <div className={styles.mobilePanel} style={{ paddingTop: 20 }}>
                    <div className={styles.mobileImg}>
                      <Image
                        src={devImg.src}
                        alt={devImg.alt}
                        fill
                        sizes="100vw"
                        style={{ objectFit: 'cover', objectPosition: dev.indexObjectPosition }}
                      />
                    </div>
                    <h3 className={styles.mobileOpenName}>{dev.name}</h3>
                    <div className={styles.mobileMeta}>
                      <span>{dev.city}</span>
                      <StatusTag status={dev.status} label={dev.statusLabel} />
                    </div>
                    <Button href={`/developments/${dev.slug}`} variant="text">
                      Explore {dev.name}
                    </Button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className={styles.mobileToggle}
                    onClick={() => setActiveSlug(dev.slug)}
                  >
                    <span className={styles.mobileRowName}>{dev.name}</span>
                    <span className={styles.mobileRowCity}>{dev.city}</span>
                  </button>
                )}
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
