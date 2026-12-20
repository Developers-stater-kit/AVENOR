'use client';

import React from 'react';
import { m } from 'motion/react';
import { CITIES } from '@/utils/data-content';
import { EASE_CURTAIN } from '@/components/motion/Reveal';
import styles from './CoordinatePlate.module.css';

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

/**
 * A surveyor's plate: the five cities plotted by latitude and longitude only —
 * deliberately not a map, so nothing is implied beyond the coordinates.
 */
export function CoordinatePlate({
  active,
  onSelect,
  className,
}: {
  active: string;
  onSelect?: (slug: string) => void;
  className?: string;
}) {
  const city = CITIES.find((c) => c.slug === active) ?? CITIES[0]!;
  const ax = toX(city.lng);
  const ay = toY(city.lat);
  const lats = [10, 12, 14, 16, 18, 20, 22, 24, 26];
  const lngs = [70, 72, 74, 76, 78, 80];

  return (
    <svg
      className={`${styles.plate} ${className ?? ''}`.trim()}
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
          <g
            key={c.slug}
            className={onSelect ? styles.point : undefined}
            onClick={onSelect ? () => onSelect(c.slug) : undefined}
          >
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
