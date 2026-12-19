'use client';

import React from 'react';
import type { CityItem } from '@/utils/data-content';
import styles from './CoordinatePlot.module.css';

interface CoordinatePlotProps {
  cities: CityItem[];
  activeSlug: string;
  onSelect?: (slug: string) => void;
  size?: number;
}

const MIN_LAT = 10;
const MAX_LAT = 26;
const MIN_LNG = 70;
const MAX_LNG = 80;
const PAD = 24;
const VB = 200;
const INNER = VB - PAD * 2;

function toX(lng: number): number {
  return PAD + ((lng - MIN_LNG) / (MAX_LNG - MIN_LNG)) * INNER;
}

function toY(lat: number): number {
  return PAD + ((MAX_LAT - lat) / (MAX_LAT - MIN_LAT)) * INNER;
}

/**
 * Pure latitude/longitude coordinate plot SVG (no map outline drawn).
 */
export function CoordinatePlot({
  cities,
  activeSlug,
  onSelect,
  size = 200,
}: CoordinatePlotProps) {
  const latTicks = [10, 12, 14, 16, 18, 20, 22, 24, 26];
  const lngTicks = [70, 72, 74, 76, 78, 80];
  const ariaLabel = `Coordinate plot of Indian cities: ${cities
    .map((c) => `${c.name} (${c.coordLabel})`)
    .join(', ')}`;

  return (
    <svg
      className={styles.plot}
      viewBox={`0 0 ${VB} ${VB}`}
      width={size}
      height={size}
      role="img"
      aria-label={ariaLabel}
    >
      <rect width={VB} height={VB} fill="var(--color-limewash)" />
      {latTicks.map((lat) => {
        const y = toY(lat);
        return (
          <g key={`lat-${lat}`}>
            <line
              x1={PAD}
              y1={y}
              x2={VB - PAD}
              y2={y}
              stroke="var(--color-travertine)"
              strokeWidth={1}
            />
            {lat % 4 === 2 ? (
              <text
                x={4}
                y={y + 3}
                fill="var(--color-lichen)"
                fontSize={8.5}
                fontFamily="var(--font-sans)"
              >
                {lat}°
              </text>
            ) : null}
          </g>
        );
      })}
      {lngTicks.map((lng) => {
        const x = toX(lng);
        return (
          <g key={`lng-${lng}`}>
            <line
              x1={x}
              y1={PAD}
              x2={x}
              y2={VB - PAD}
              stroke="var(--color-travertine)"
              strokeWidth={1}
            />
            {lng % 4 === 2 ? (
              <text
                x={x}
                y={VB - 7}
                textAnchor="middle"
                fill="var(--color-lichen)"
                fontSize={8.5}
                fontFamily="var(--font-sans)"
              >
                {lng}°
              </text>
            ) : null}
          </g>
        );
      })}

      {cities.map((city) => {
        const x = toX(city.lng);
        const y = toY(city.lat);
        const isActive = city.slug === activeSlug;
        const sq = isActive ? 12 : 7;
        const labelOffset = city.anchor === 'end' ? -10 : 10;

        return (
          <g
            key={city.slug}
            style={{ cursor: onSelect ? 'pointer' : 'default' }}
            onClick={() => onSelect?.(city.slug)}
          >
            <rect
              x={x - sq / 2}
              y={y - sq / 2}
              width={sq}
              height={sq}
              fill={isActive ? 'var(--color-carbon)' : 'var(--color-bronze)'}
            />
            <text
              x={x + labelOffset}
              y={y + 3}
              textAnchor={city.anchor}
              fill={isActive ? 'var(--color-carbon)' : 'var(--color-lichen)'}
              fontSize={isActive ? 9.5 : 8.5}
              fontWeight={isActive ? 600 : 400}
              fontFamily="var(--font-sans)"
            >
              {city.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
