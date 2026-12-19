import React from 'react';

interface FloorPlanSVGProps {
  title: string;
  planId: string;
}

/**
 * Architectural floor plan schematic SVG (640×460 viewBox, Carbon walls, Limewash courtyard).
 */
export function FloorPlanSVG({ title, planId }: FloorPlanSVGProps) {
  const isSection = planId === 'section';

  return (
    <svg
      viewBox="0 0 640 460"
      style={{ width: '100%', height: 'auto', backgroundColor: 'var(--color-porcelain)', border: '1px solid var(--color-travertine)' }}
      role="img"
      aria-label={`Schematic drawing: ${title}. See accompanying room table for text alternative.`}
    >
      {isSection ? (
        <>
          <line x1="60" y1="360" x2="580" y2="360" stroke="var(--color-carbon)" strokeWidth={2} />
          {[140, 210, 280, 350].map((y) => (
            <g key={y}>
              <rect x="110" y={y} width="420" height="8" fill="var(--color-carbon)" />
              <rect x="110" y={y + 8} width="90" height="62" fill="var(--color-limewash)" opacity="0.65" />
            </g>
          ))}
          <text x="155" y="180" textAnchor="middle" fontSize="11" fill="var(--color-carbon)" fontFamily="var(--font-sans)">
            Verandah 3m
          </text>
          <text x="360" y="250" textAnchor="middle" fontSize="12" fill="var(--color-carbon)" fontFamily="var(--font-sans)">
            Living bay · board-formed soffit
          </text>
          <line x1="80" y1="140" x2="80" y2="360" stroke="var(--color-bronze)" strokeWidth={1} strokeDasharray="4 4" />
        </>
      ) : (
        <>
          {/* Outer structural wall */}
          <rect x="64" y="56" width="512" height="332" fill="none" stroke="var(--color-carbon)" strokeWidth={5} />
          {/* Planted courtyard */}
          <rect
            x="230"
            y="148"
            width="180"
            height="148"
            fill="var(--color-limewash)"
            stroke="var(--color-bronze)"
            strokeWidth={1.5}
            strokeDasharray="6 4"
          />
          <circle cx="320" cy="222" r="24" fill="none" stroke="var(--color-lichen)" strokeWidth={1} />
          <text x="320" y="218" textAnchor="middle" fontSize="13" fill="var(--color-carbon)" fontFamily="var(--font-sans)" fontWeight={500}>
            Courtyard
          </text>
          <text x="320" y="236" textAnchor="middle" fontSize="11" fill="var(--color-lichen)" fontFamily="var(--font-sans)">
            [—] sq ft
          </text>

          {/* Interior partitions */}
          <line x1="230" y1="56" x2="230" y2="388" stroke="var(--color-carbon)" strokeWidth={2} />
          <line x1="410" y1="56" x2="410" y2="388" stroke="var(--color-carbon)" strokeWidth={2} />
          <line x1="64" y1="220" x2="230" y2="220" stroke="var(--color-carbon)" strokeWidth={2} />
          <line x1="410" y1="220" x2="576" y2="220" stroke="var(--color-carbon)" strokeWidth={2} />

          {/* Room labels */}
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

          {/* Dimension line */}
          <line x1="64" y1="422" x2="576" y2="422" stroke="var(--color-lichen)" strokeWidth={1} />
          <line x1="64" y1="416" x2="64" y2="428" stroke="var(--color-lichen)" strokeWidth={1} />
          <line x1="576" y1="416" x2="576" y2="428" stroke="var(--color-lichen)" strokeWidth={1} />
          <text x="320" y="438" textAnchor="middle" fontSize="11" fill="var(--color-lichen)" fontFamily="var(--font-sans)">
            Indicative schematic · not to scale
          </text>

          {/* North arrow */}
          <g transform="translate(596, 72)">
            <line x1="0" y1="26" x2="0" y2="0" stroke="var(--color-carbon)" strokeWidth={1.5} />
            <polyline points="-5,7 0,0 5,7" fill="none" stroke="var(--color-carbon)" strokeWidth={1.5} />
            <text x="0" y="40" textAnchor="middle" fontSize="10" fontWeight={600} fill="var(--color-carbon)" fontFamily="var(--font-sans)">N</text>
          </g>
        </>
      )}
    </svg>
  );
}
