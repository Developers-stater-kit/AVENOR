import React from 'react';

interface LogoProps {
  className?: string;
  height?: number;
  width?: number | string;
  color?: string;
  strokeWidth?: number;
  ariaLabel?: string;
}

/**
 * Ligated AVENOR wordmark (used at >= 24px height).
 * Exact SVG geometry from V2-01 / Section E1.
 */
export function Wordmark({
  className,
  height = 24,
  width,
  color = 'currentColor',
  strokeWidth = 10,
  ariaLabel = 'AVENOR',
}: LogoProps) {
  const isFooter = strokeWidth === 8;
  const r = isFooter ? 46 : 45;
  const ex = isFooter ? 136 : 137;
  const nx = isFooter ? 222 : 223;
  const rx = isFooter ? 452 : 453;

  return (
    <svg
      className={className}
      viewBox="-5 -6 528 112"
      height={width ? undefined : height}
      width={width}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      strokeMiterlimit={10}
      role="img"
      aria-label={ariaLabel}
    >
      <polyline points="0,100 34,0 68,100 102,0" />
      <line x1="13" y1="64" x2="55" y2="64" />
      <line x1={ex} y1="0" x2={ex} y2="100" />
      <line x1={ex} y1="5" x2="188" y2="5" />
      <line x1={ex} y1="50" x2="188" y2="50" />
      <line x1={ex} y1="95" x2="188" y2="95" />
      <polyline points={`${nx},100 ${nx},2 283,98 283,0`} />
      <circle cx="368" cy="50" r={r} />
      <path d={`M${rx},100 V5 H486 A22.5 22.5 0 0 1 486,50 H${rx}`} />
      <line x1="478" y1="50" x2="512" y2="100" />
    </svg>
  );
}

/**
 * Unligated AVENOR wordmark (used below 24px height, e.g. mobile header).
 */
export function WordmarkPlain({
  className,
  height = 14,
  color = 'currentColor',
  strokeWidth = 10,
  ariaLabel = 'AVENOR',
}: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="-5 -6 588 112"
      height={height}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      strokeMiterlimit={10}
      role="img"
      aria-label={ariaLabel}
    >
      <polyline points="0,100 34,0 68,100" />
      <line x1="13" y1="64" x2="55" y2="64" />
      <polyline points="94,0 128,100 162,0" />
      <line x1="197" y1="0" x2="197" y2="100" />
      <line x1="197" y1="5" x2="248" y2="5" />
      <line x1="197" y1="50" x2="248" y2="50" />
      <line x1="197" y1="95" x2="248" y2="95" />
      <polyline points="283,100 283,2 343,98 343,0" />
      <circle cx="428" cy="50" r="45" />
      <path d="M513,100 V5 H546 A22.5 22.5 0 0 1 546,50 H513" />
      <line x1="538" y1="50" x2="572" y2="100" />
    </svg>
  );
}

/**
 * A–V ligature monogram with crossbar.
 */
export function Monogram({
  className,
  height = 44,
  color = 'currentColor',
  strokeWidth = 11,
  ariaLabel,
}: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="-8 -10 118 120"
      height={height}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      strokeMiterlimit={10}
      aria-hidden={!ariaLabel}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
    >
      <polyline points="0,100 34,0 68,100 102,0" />
      <line x1="13" y1="64" x2="55" y2="64" />
    </svg>
  );
}
