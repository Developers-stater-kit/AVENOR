'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, m } from 'motion/react';
import { CITIES, SITE_CONTENT, getImageById, getDevelopmentBySlug } from '@/utils/data-content';
import { EASE_CURTAIN, EASE_SETTLE, Fade, Words } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Button } from '@/components/ui/Button';
import { StatusTag } from '@/components/ui/StatusTag';
import { CoordinatePlate } from '@/components/ui/CoordinatePlate';
import styles from './Locations.module.css';

export function Locations() {
  const { locations: c } = SITE_CONTENT;
  const [active, setActive] = useState('bengaluru');
  const city = CITIES.find((x) => x.slug === active)!;
  const dev = getDevelopmentBySlug(city.developmentSlug);
  const img = getImageById(city.imageId);

  return (
    <section id="locations" className={`${styles.section} surface-charcoal`} data-surface="dark" aria-labelledby="locations-title">
      <div className="wrap">
        <SectionLabel num={c.num} label={c.label} />

        <div className={styles.grid}>
          <div className={styles.left}>
            <Words as="h2" text={c.heading} className={`t-h2 ${styles.title}`} italicWords={['street']} />
            <Fade>
              <p className="t-body muted">{c.intro}</p>
            </Fade>

            <ul className={styles.list} role="tablist" aria-label="Cities">
              {CITIES.map((x) => {
                const on = x.slug === active;
                return (
                  <li key={x.slug}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-controls="location-panel"
                      className={`${styles.cityBtn} ${on ? styles.cityBtnOn : ''}`}
                      onClick={() => setActive(x.slug)}
                      onMouseEnter={() => setActive(x.slug)}
                      onFocus={() => setActive(x.slug)}
                    >
                      <span className={styles.cityName}>{x.name}</span>
                      <span className={styles.cityDev}>{x.development}</span>
                      <span className={`t-mono ${styles.cityCoord}`}>{x.coordLabel}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={styles.right} id="location-panel" role="tabpanel" aria-live="polite">
            <div className={styles.photo}>
              <AnimatePresence initial={false}>
                <m.div
                  key={img.id}
                  className={styles.photoImg}
                  initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  exit={{ opacity: 0.999, transition: { duration: 1 } }}
                  transition={{ duration: 1, ease: EASE_CURTAIN }}
                >
                  <m.div
                    className={styles.photoImg}
                    initial={{ scale: 1.15 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.6, ease: EASE_SETTLE }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 40vw, 90vw"
                      style={{ objectFit: 'cover', objectPosition: img.objectPosition }}
                    />
                  </m.div>
                </m.div>
              </AnimatePresence>
            </div>

            <div className={styles.plateWrap}>
              <CoordinatePlate active={active} onSelect={setActive} />
            </div>

            <div className={styles.info}>
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={city.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.45, ease: EASE_SETTLE }}
                  className={styles.infoInner}
                >
                  <div className={styles.infoHead}>
                    <span className="t-h4">
                      {city.development} <span className="muted">· {city.name}</span>
                    </span>
                    {dev ? <StatusTag status={dev.status} label={dev.statusLabel} /> : null}
                  </div>
                  <p className="t-small muted">{city.note}</p>
                  <p className="t-mono muted">{city.travel}</p>
                  <Button href={`/developments/${city.developmentSlug}`} variant="text">
                    {c.viewLink}
                  </Button>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
