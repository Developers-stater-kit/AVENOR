'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { m, AnimatePresence } from 'motion/react';
import { CITIES, SITE_CONTENT, getImageById } from '@/utils/data-content';
import { Container } from '@/components/layout/Container';
import { DatumReveal, FadeRise, LineReveal } from '@/components/motion/Reveal';
import { ParallaxFrame } from '@/components/motion/ParallaxFrame';
import { CoordinatePlot } from '@/components/ui/CoordinatePlot';
import styles from './Locations.module.css';

const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Locations() {
  const { locations } = SITE_CONTENT;
  const [activeSlug, setActiveSlug] = useState('bengaluru');
  const activeCity = CITIES.find((c) => c.slug === activeSlug) ?? CITIES[CITIES.length - 1]!;
  const img = getImageById(activeCity.imageId);

  return (
    <section id="locations" className={styles.section} aria-labelledby="locations-heading">
      <Container>
        <DatumReveal num={locations.num} label={locations.label} />

        <div className={styles.layout}>
          <div className={styles.mediaCol}>
            <ParallaxFrame className={styles.imageWrap} intensity={7}>
              <AnimatePresence mode="wait">
                <m.div
                  key={activeCity.slug}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.42, ease: SETTLE }}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width:1280px) 519px, 100vw"
                    style={{ objectFit: 'cover', objectPosition: img.objectPosition }}
                  />
                </m.div>
              </AnimatePresence>
            </ParallaxFrame>
            <p className={styles.caption}>{activeCity.caption}</p>
          </div>

          <div className={styles.rightCol}>
            <h2 id="locations-heading" className={styles.heading}>
              <LineReveal>{locations.heading}</LineReveal>
            </h2>

            <ul className={styles.cityList}>
              {CITIES.map((city, idx) => {
                const isActive = city.slug === activeCity.slug;
                return (
                  <m.li
                    key={city.slug}
                    className={`${styles.cityItem} ${isActive ? styles.cityActive : ''}`.trim()}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.08 }}
                    transition={{ duration: 0.5, delay: idx * 0.05, ease: SETTLE }}
                    style={{ willChange: 'transform, opacity' }}
                  >
                    <button
                      type="button"
                      className={styles.cityBtn}
                      aria-expanded={isActive}
                      onClick={() => setActiveSlug(city.slug)}
                    >
                      <span className={styles.cityName}>{city.name}</span>
                      <span className={styles.cityDev}>{city.development}</span>
                      <span className={styles.cityCoords}>{city.coordLabel}</span>
                    </button>
                    {isActive ? (
                      <m.div
                        className={styles.cityDetail}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, ease: SETTLE }}
                      >
                        <p className={styles.cityNote}>{city.note}</p>
                        <p className={styles.cityTravel}>{city.travel}</p>
                      </m.div>
                    ) : null}
                  </m.li>
                );
              })}
            </ul>

            <FadeRise className={styles.plotRow} delay={0.1}>
              <CoordinatePlot
                cities={CITIES}
                activeSlug={activeCity.slug}
                onSelect={setActiveSlug}
              />
              <p className={styles.plotNote}>{locations.plotNote}</p>
            </FadeRise>
          </div>
        </div>
      </Container>
    </section>
  );
}
