import React from 'react';

/**
 * Architectural sun-path diagram SVG (640×360 viewBox, Limewash background).
 */
export function SunPathSVG({ caption }: { caption: string }) {
  return (
    <figure style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <svg
        viewBox="0 0 640 360"
        style={{ width: '100%', height: 'auto', backgroundColor: 'var(--color-limewash)' }}
        role="img"
        aria-label="Sun-path arcs across the west verandah in June, March and December"
      >
        {/* Horizon & axes */}
        <line x1="48" y1="292" x2="592" y2="292" stroke="var(--color-carbon)" strokeWidth={1.5} />
        <line x1="320" y1="292" x2="320" y2="48" stroke="var(--color-travertine)" strokeWidth={1} />

        {/* June solstice arc */}
        <path
          d="M84,292 Q320,16 556,292"
          fill="none"
          stroke="var(--color-carbon)"
          strokeWidth={1.5}
        />
        {/* March equinox arc (dashed) */}
        <path
          d="M116,292 Q320,86 524,292"
          fill="none"
          stroke="var(--color-lichen)"
          strokeWidth={1.5}
          strokeDasharray="6 4"
        />
        {/* December solstice arc (Bronze) */}
        <path
          d="M148,292 Q320,160 492,292"
          fill="none"
          stroke="var(--color-bronze)"
          strokeWidth={2}
        />

        {/* Verandah schematic box */}
        <rect
          x="266"
          y="256"
          width="108"
          height="36"
          fill="var(--color-porcelain)"
          stroke="var(--color-carbon)"
          strokeWidth={1.5}
        />
        <line x1="252" y1="256" x2="388" y2="256" stroke="var(--color-carbon)" strokeWidth={4} />
        <text x="320" y="279" textAnchor="middle" fontSize="11" fill="var(--color-carbon)" fontFamily="var(--font-sans)">
          Verandah · 3m
        </text>

        {/* Arc labels */}
        <text x="320" y="128" textAnchor="middle" fontSize="11" fill="var(--color-carbon)" fontFamily="var(--font-sans)">
          June solstice
        </text>
        <text x="320" y="176" textAnchor="middle" fontSize="11" fill="var(--color-lichen)" fontFamily="var(--font-sans)">
          March equinox
        </text>
        <text x="320" y="220" textAnchor="middle" fontSize="11" fill="var(--color-bronze-text)" fontFamily="var(--font-sans)">
          December solstice
        </text>

        <text x="64" y="316" fontSize="11" fill="var(--color-lichen)" fontFamily="var(--font-sans)">East</text>
        <text x="576" y="316" textAnchor="end" fontSize="11" fill="var(--color-lichen)" fontFamily="var(--font-sans)">West</text>
      </svg>
      <figcaption className="t-caption" style={{ color: 'var(--color-lichen)' }}>
        {caption}
      </figcaption>
    </figure>
  );
}
