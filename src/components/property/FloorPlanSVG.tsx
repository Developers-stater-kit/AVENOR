'use client';

import React from 'react';
import { m } from 'motion/react';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';

const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface FloorPlanSVGProps {
  title: string;
  planId: string;
}

/**
 * Architectural floor plan schematic SVG (640×460 viewBox, Carbon walls, Limewash courtyard).
 * Walls, courtyard outline, partitions and north arrow draft in cleanly with pathLength.
 */
export function FloorPlanSVG({ title, planId }: FloorPlanSVGProps) {
  const reduced = useAppReducedMotion();
  const isSection = planId === 'section';

  const draw = (delay: number, duration = 0.65) =>
    reduced
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0.2 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration, delay, ease: SETTLE },
        };

  const fadeText = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.35, delay, ease: SETTLE },
        };

  return (
    <svg
      key={planId}
      viewBox="0 0 640 460"
      style={{
        width: '100%',
        height: 'auto',
        backgroundColor: 'var(--color-porcelain)',
        border: '1px solid var(--color-travertine)',
      }}
      role="img"
      aria-label={`Schematic drawing: ${title}. See accompanying room table for text alternative.`}
    >
      {isSection ? (
        <>
          <m.line
            x1="60"
            y1="360"
            x2="580"
            y2="360"
            stroke="var(--color-carbon)"
            strokeWidth={2}
            {...draw(0)}
          />
          {[140, 210, 280, 350].map((y, idx) => (
            <g key={y}>
              <m.rect
                x="110"
                y={y}
                width="420"
                height="8"
                fill="var(--color-carbon)"
                {...fadeText(0.12 + idx * 0.08)}
              />
              <m.rect
                x="110"
                y={y + 8}
                width="90"
                height="62"
                fill="var(--color-limewash)"
                opacity="0.65"
                {...fadeText(0.2 + idx * 0.08)}
              />
            </g>
          ))}
          <m.text x="155" y="180" textAnchor="middle" fontSize="11" fill="var(--color-carbon)" fontFamily="var(--font-sans)" {...fadeText(0.45)}>
            Verandah 3m
          </m.text>
          <m.text x="360" y="250" textAnchor="middle" fontSize="12" fill="var(--color-carbon)" fontFamily="var(--font-sans)" {...fadeText(0.5)}>
            Living bay · board-formed soffit
          </m.text>
          <m.line x1="80" y1="140" x2="80" y2="360" stroke="var(--color-bronze)" strokeWidth={1} strokeDasharray="4 4" {...draw(0.3)} />
        </>
      ) : (
        <>
          {/* Outer structural wall */}
          <m.rect
            x="64"
            y="56"
            width="512"
            height="332"
            fill="none"
            stroke="var(--color-carbon)"
            strokeWidth={5}
            {...draw(0, 0.85)}
          />
          {/* Planted courtyard */}
          <m.rect
            x="230"
            y="148"
            width="180"
            height="148"
            fill="var(--color-limewash)"
            stroke="var(--color-bronze)"
            strokeWidth={1.5}
            strokeDasharray="6 4"
            {...draw(0.22, 0.7)}
          />
          <m.circle cx="320" cy="222" r="24" fill="none" stroke="var(--color-lichen)" strokeWidth={1} {...draw(0.42, 0.5)} />
          <m.text x="320" y="218" textAnchor="middle" fontSize="13" fill="var(--color-carbon)" fontFamily="var(--font-sans)" fontWeight={500} {...fadeText(0.5)}>
            Courtyard
          </m.text>
          <m.text x="320" y="236" textAnchor="middle" fontSize="11" fill="var(--color-lichen)" fontFamily="var(--font-sans)" {...fadeText(0.54)}>
            [—] sq ft
          </m.text>

          {/* Interior partitions */}
          <m.line x1="230" y1="56" x2="230" y2="388" stroke="var(--color-carbon)" strokeWidth={2} {...draw(0.18)} />
          <m.line x1="410" y1="56" x2="410" y2="388" stroke="var(--color-carbon)" strokeWidth={2} {...draw(0.24)} />
          <m.line x1="64" y1="220" x2="230" y2="220" stroke="var(--color-carbon)" strokeWidth={2} {...draw(0.3)} />
          <m.line x1="410" y1="220" x2="576" y2="220" stroke="var(--color-carbon)" strokeWidth={2} {...draw(0.36)} />

          {/* Room labels */}
          <m.g {...fadeText(0.46)}>
            <text x="147" y="136" textAnchor="middle" fontSize="13" fill="var(--color-carbon)" fontFamily="var(--font-sans)">Living & dining</text>
            <text x="147" y="154" textAnchor="middle" fontSize="11" fill="var(--color-lichen)" fontFamily="var(--font-sans)">[—] sq ft</text>

            <text x="147" y="302" textAnchor="middle" fontSize="13" fill="var(--color-carbon)" fontFamily="var(--font-sans)">Kitchen & utility</text>
            <text x="147" y="320" textAnchor="middle" fontSize="11" fill="var(--color-lichen)" fontFamily="var(--font-sans)">[—] sq ft</text>

            <text x="320" y="102" textAnchor="middle" fontSize="13" fill="var(--color-carbon)" fontFamily="var(--font-sans)">West verandah</text>
            <text x="320" y="120" textAnchor="middle" fontSize="11" fill="var(--color-lichen)" fontFamily="var(--font-sans)">[—] sq ft</text>

            <text x="320" y="340" textAnchor="middle" fontSize="13" fill="var(--color-carbon)" fontFamily="var(--font-sans)">Gallery passage</text>

            <text x="493" y="136" textAnchor="middle" fontSize="13" fill="var(--color-carbon)" fontFamily="var(--font-sans)">Primary suite</text>
            <text x="493" y="154" textAnchor="middle" fontSize="11" fill="var(--color-lichen)" fontFamily="var(--font-sans)">[—] sq ft</text>

            <text x="493" y="302" textAnchor="middle" fontSize="13" fill="var(--color-carbon)" fontFamily="var(--font-sans)">Bedrooms</text>
            <text x="493" y="320" textAnchor="middle" fontSize="11" fill="var(--color-lichen)" fontFamily="var(--font-sans)">[—] sq ft</text>
          </m.g>

          {/* Dimension line */}
          <m.line x1="64" y1="422" x2="576" y2="422" stroke="var(--color-lichen)" strokeWidth={1} {...draw(0.45)} />
          <m.line x1="64" y1="416" x2="64" y2="428" stroke="var(--color-lichen)" strokeWidth={1} {...fadeText(0.55)} />
          <m.line x1="576" y1="416" x2="576" y2="428" stroke="var(--color-lichen)" strokeWidth={1} {...fadeText(0.55)} />
          <m.text x="320" y="438" textAnchor="middle" fontSize="11" fill="var(--color-lichen)" fontFamily="var(--font-sans)" {...fadeText(0.55)}>
            Indicative schematic · not to scale
          </m.text>

          {/* North arrow */}
          <g transform="translate(596, 72)">
            <m.line x1="0" y1="26" x2="0" y2="0" stroke="var(--color-carbon)" strokeWidth={1.5} {...draw(0.52, 0.35)} />
            <m.polyline points="-5,7 0,0 5,7" fill="none" stroke="var(--color-carbon)" strokeWidth={1.5} {...draw(0.6, 0.3)} />
            <m.text x="0" y="40" textAnchor="middle" fontSize="10" fontWeight={600} fill="var(--color-carbon)" fontFamily="var(--font-sans)" {...fadeText(0.62)}>N</m.text>
          </g>
        </>
      )}
    </svg>
  );
}
