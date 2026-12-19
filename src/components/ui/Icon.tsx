import React from 'react';

export type IconName =
  | 'arrow'
  | 'arrow-left'
  | 'plus'
  | 'close'
  | 'menu'
  | 'pin'
  | 'calendar'
  | 'phone'
  | 'mail'
  | 'download'
  | 'play'
  | 'filter'
  | 'grid'
  | 'list'
  | 'search'
  | 'check'
  | 'alert'
  | 'expand'
  | 'chevron-down';

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
  label?: string;
}

const PATHS: Record<IconName, React.ReactNode> = {
  arrow: (
    <>
      <path d="M3 10h13" />
      <path d="M11 5l5 5-5 5" />
    </>
  ),
  'arrow-left': (
    <>
      <path d="M17 10H4" />
      <path d="M9 5l-5 5 5 5" />
    </>
  ),
  plus: (
    <>
      <path d="M10 3v14" />
      <path d="M3 10h14" />
    </>
  ),
  close: (
    <>
      <path d="M4 4l12 12" />
      <path d="M16 4L4 16" />
    </>
  ),
  menu: (
    <>
      <path d="M2 6h16" />
      <path d="M2 14h16" />
    </>
  ),
  pin: (
    <>
      <path d="M10 18s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
      <circle cx="10" cy="8" r="2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="14" height="13" />
      <path d="M3 8h14" />
      <path d="M7 2v4" />
      <path d="M13 2v4" />
    </>
  ),
  phone: (
    <path d="M4 3h4l1.5 4-2.2 1.5a11 11 0 0 0 4.2 4.2L13 10.5l4 1.5v4c0 1-1 1.5-2 1.5C8.5 17.5 2.5 11.5 2.5 5 2.5 4 3 3 4 3z" />
  ),
  mail: (
    <>
      <rect x="2.5" y="4.5" width="15" height="11" />
      <path d="M2.5 5.5L10 11l7.5-5.5" />
    </>
  ),
  download: (
    <>
      <path d="M10 3v10" />
      <path d="M6 9l4 4 4-4" />
      <path d="M3 16h14" />
    </>
  ),
  play: <polygon points="6,4 16,10 6,16" />,
  filter: (
    <>
      <path d="M3 5h14" />
      <path d="M6 10h8" />
      <path d="M8.5 15h3" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="6" height="6" />
      <rect x="11" y="3" width="6" height="6" />
      <rect x="3" y="11" width="6" height="6" />
      <rect x="11" y="11" width="6" height="6" />
    </>
  ),
  list: (
    <>
      <path d="M3 5h14" />
      <path d="M3 10h14" />
      <path d="M3 15h14" />
    </>
  ),
  search: (
    <>
      <circle cx="9" cy="9" r="5.5" />
      <path d="M13.2 13.2L17 17" />
    </>
  ),
  check: <path d="M4 10.5l4 4 8-8.5" />,
  alert: (
    <>
      <circle cx="10" cy="10" r="7" />
      <path d="M10 6.5v4.5" />
      <circle cx="10" cy="14" r="0.5" fill="currentColor" />
    </>
  ),
  expand: (
    <>
      <path d="M3 8V3h5" />
      <path d="M17 8V3h-5" />
      <path d="M3 12v5h5" />
      <path d="M17 12v5h-5" />
    </>
  ),
  'chevron-down': <path d="M5 7.5l5 5 5-5" />,
};

/**
 * Custom 20×20 inline SVG icon set (1.25px stroke, square ends, mitred joins).
 */
export function Icon({ name, size = 20, className, label }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden={!label}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      {PATHS[name]}
    </svg>
  );
}
