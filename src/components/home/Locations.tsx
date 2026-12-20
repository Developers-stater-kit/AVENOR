'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, m } from 'motion/react';
import { CITIES, SITE_CONTENT, getImageById, getDevelopmentBySlug } from '@/utils/data-content';
import { EASE_CURTAIN, EASE_SETTLE, Fade, Words } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Button } from '@/components/ui/Button';
import { StatusTag } from '@/components/ui/StatusTag';
import styles from './Locations.module.css';

const MIN_LAT = 10;
const MAX_LAT = 26;
const MIN_LNG = 70;
const MAX_LNG = 80;
const VB = 400;
const PAD = 44;
const toX = (lng: number) => PAD + ((lng - MIN_LNG) / (MAX_LNG - MIN_LNG)) * (VB - PAD * 2);
const toY = (lat: number) => PAD + ((MAX_LAT - lat) / (MAX_LAT - MIN_LAT)) * (VB - PAD * 2);
// Mumbai and Alibaug sit 0.44° apart: pull their labels away from each other.
const LABEL_NUDGE: Record<string, number> = { mumbai: -7, alibaug: 9 };

function Plate({ active, onSelect }: { active: string; onSelect: (s: string) => void }) {
  const city = CITIES.find((c) => c.slug === active)!;
  const ax = toX(city.lng);
  const ay = toY(city.lat);
  const lats = [10, 12, 14, 16, 18, 20, 22, 24, 26];
  const lngs = [70, 72, 74, 76, 78, 80];

  return (
    <svg
      className={styles.plate}
      viewBox={`0 0 ${VB} ${VB}`}
      role="img"
      aria-label={`Coordinate plot. ${CITIES.map((c) => `${c.name} ${c.coordLabel}`).join('; ')}`}
    >
      <rect width={VB} height={VB} fill="var(--ivory-100)" />
      {lats.map((lat) => (
        <g key={`a${lat}`}>
          <line x1={PAD} x2={VB - PAD} y1={toY(lat)} y2={toY(lat)} stroke="rgba(20,20,18,0.12)" />
          {lat % 4 === 2 ? (
            <text x={PAD - 10} y={toY(lat) + 3} textAnchor="end" className={styles.tick}>
              {lat}°N
            </text>
          ) : null}
        </g>
      ))}
      {lngs.map((lng) => (
        <g key={`o${lng}`}>
          <line y1={PAD} y2={VB - PAD} x1={toX(lng)} x2={toX(lng)} stroke="rgba(20,20,18,0.12)" />
          {lng % 4 === 2 ? (
            <text x={toX(lng)} y={VB - PAD + 18} textAnchor="middle" className={styles.tick}>
              {lng}°E
            </text>
          ) : null}
        </g>
      ))}

      {/* Crosshair travels to the active city */}
      <m.line
        x1={PAD}
        x2={VB - PAD}
        stroke="var(--bronze-600)"
        strokeWidth={0.8}
        initial={false}
        animate={{ y1: ay, y2: ay }}
        transition={{ duration: 0.9, ease: EASE_CURTAIN }}
      />
      <m.line
        y1={PAD}
        y2={VB - PAD}
        stroke="var(--bronze-600)"
        strokeWidth={0.8}
        initial={false}
        animate={{ x1: ax, x2: ax }}
        transition={{ duration: 0.9, ease: EASE_CURTAIN }}
      />

      {CITIES.map((c) => {
        const x = toX(c.lng);
        const y = toY(c.lat);
        const on = c.slug === active;
        return (
          <g key={c.slug} className={styles.point} onClick={() => onSelect(c.slug)}>
            <rect
              x={x - (on ? 6 : 4)}
              y={y - (on ? 6 : 4)}
              width={on ? 12 : 8}
              height={on ? 12 : 8}
              fill={on ? 'var(--charcoal-900)' : 'var(--ivory-100)'}
              stroke="var(--charcoal-900)"
              strokeWidth={1}
              style={{ transition: 'all 500ms cubic-bezier(0.16,1,0.3,1)' }}
            />
            <text
              x={c.anchor === 'end' ? x - 12 : x + 12}
              y={y + 4 + (LABEL_NUDGE[c.slug] ?? 0)}
              textAnchor={c.anchor}
              className={on ? styles.cityOn : styles.city}
            >
              {c.name}
            </text>
          </g>
        );
      })}
      <text x={PAD} y={PAD - 16} className={styles.tick}>
        {city.coordLabel}
      </text>
    </svg>
  );
}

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
              <Plate active={active} onSelect={setActive} />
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
