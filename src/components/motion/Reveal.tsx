'use client';

import React, { useRef } from 'react';
import { m, useInView, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useStageReady } from './Stage';

export const EASE_SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];

type Trigger = 'view' | 'stage';

/** Shared trigger: on scroll into view, or when the stage opens (heroes). */
function useShown(ref: React.RefObject<Element | null>, trigger: Trigger, amount = 0.35) {
  const inView = useInView(ref, { once: true, amount });
  const ready = useStageReady();
  return trigger === 'stage' ? ready : inView && ready;
}

/* ─────────────────────────────────────────────────────────────
 * Lines — explicit, art-directed line breaks rising from masks.
 * ──────────────────────────────────────────────────────────── */
interface LinesProps {
  lines: React.ReactNode[];
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';
  className?: string;
  lineClassName?: string;
  trigger?: Trigger;
  delay?: number;
  stagger?: number;
  duration?: number;
  id?: string;
}

export function Lines({
  lines,
  as = 'div',
  className,
  lineClassName,
  trigger = 'view',
  delay = 0,
  stagger = 0.09,
  duration = 1.1,
  id,
}: LinesProps) {
  const ref = useRef<HTMLElement>(null);
  const shown = useShown(ref, trigger, 0.3);
  const Tag = as as React.ElementType;

  return (
    <Tag ref={ref} className={className} id={id}>
      {lines.map((line, i) => (
        <span key={i} className={`line-mask ${lineClassName ?? ''}`.trim()}>
          <m.span
            initial={{ y: '108%', rotate: 2.5 }}
            animate={shown ? { y: '0%', rotate: 0 } : { y: '108%', rotate: 2.5 }}
            transition={{ duration, delay: delay + i * stagger, ease: EASE_SETTLE }}
            style={{ transformOrigin: '0% 100%' }}
          >
            {line}
          </m.span>
        </span>
      ))}
    </Tag>
  );
}

/* ─────────────────────────────────────────────────────────────
 * Words — automatic word split for headings of unknown wrap.
 * ──────────────────────────────────────────────────────────── */
interface WordsProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';
  className?: string;
  trigger?: Trigger;
  delay?: number;
  stagger?: number;
  italicWords?: string[];
}

export function Words({
  text,
  as = 'h2',
  className,
  trigger = 'view',
  delay = 0,
  stagger = 0.035,
  italicWords = [],
}: WordsProps) {
  const ref = useRef<HTMLElement>(null);
  const shown = useShown(ref, trigger, 0.3);
  const Tag = as as React.ElementType;
  const words = text.split(' ');

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span
            aria-hidden="true"
            style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.1em', marginBottom: '-0.1em' }}
          >
            <m.span
              style={{ display: 'inline-block' }}
              className={italicWords.includes(w.replace(/[.,]/g, '')) ? 't-italic' : undefined}
              initial={{ y: '110%' }}
              animate={shown ? { y: '0%' } : { y: '110%' }}
              transition={{ duration: 0.95, delay: delay + i * stagger, ease: EASE_SETTLE }}
            >
              {w}
            </m.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </Tag>
  );
}

/* ─────────────────────────────────────────────────────────────
 * ScrollWords — a statement that is "read" as it scrolls past.
 * ──────────────────────────────────────────────────────────── */
interface ScrollWordsProps {
  /** Segments: strings are split into words; nodes (e.g. inline images) pass through. */
  segments: Array<string | { node: React.ReactNode; key: string }>;
  className?: string;
  as?: 'p' | 'h2' | 'div';
  ariaLabel: string;
}

function ScrollWord({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: React.ReactNode }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <m.span style={{ opacity }}>{children}</m.span>;
}

export function ScrollWords({ segments, className, as = 'p', ariaLabel }: ScrollWordsProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const Tag = as as React.ElementType;

  const items: Array<{ kind: 'word'; text: string } | { kind: 'node'; node: React.ReactNode; key: string }> = [];
  segments.forEach((seg) => {
    if (typeof seg === 'string') {
      seg
        .split(' ')
        .filter(Boolean)
        .forEach((w) => items.push({ kind: 'word', text: w }));
    } else {
      items.push({ kind: 'node', node: seg.node, key: seg.key });
    }
  });
  const n = items.length;

  return (
    <Tag
      ref={ref}
      className={className}
      aria-label={ariaLabel || undefined}
      aria-hidden={ariaLabel ? undefined : true}
    >
      <span aria-hidden="true">
        {items.map((item, i) => {
          const start = i / n;
          const end = Math.min(1, start + 1.5 / n);
          if (item.kind === 'node') {
            return (
              <React.Fragment key={item.key}>
                <ScrollWord progress={scrollYProgress} range={[start, end]}>
                  {item.node}
                </ScrollWord>{' '}
              </React.Fragment>
            );
          }
          return (
            <React.Fragment key={i}>
              <ScrollWord progress={scrollYProgress} range={[start, end]}>
                {item.text}
              </ScrollWord>{' '}
            </React.Fragment>
          );
        })}
      </span>
    </Tag>
  );
}

/* ─────────────────────────────────────────────────────────────
 * Rule — an architectural hairline drawn into place.
 * ──────────────────────────────────────────────────────────── */
export function Rule({
  className,
  origin = 'left',
  delay = 0,
  trigger = 'view',
}: {
  className?: string;
  origin?: 'left' | 'center' | 'right';
  delay?: number;
  trigger?: Trigger;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useShown(ref, trigger, 0.5);
  return (
    <m.span
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{
        display: 'block',
        height: 1,
        backgroundColor: 'var(--line-strong)',
        transformOrigin: `${origin} center`,
      }}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: shown ? 1 : 0 }}
      transition={{ duration: 1.3, delay, ease: EASE_CURTAIN }}
    />
  );
}

/* ─────────────────────────────────────────────────────────────
 * Fade — reserved for supporting copy (never for headlines).
 * ──────────────────────────────────────────────────────────── */
export function Fade({
  children,
  className,
  delay = 0,
  y = 16,
  trigger = 'view',
  as = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  trigger?: Trigger;
  as?: 'div' | 'p' | 'span' | 'li' | 'dl' | 'ul' | 'figure';
}) {
  const ref = useRef<HTMLElement>(null);
  const shown = useShown(ref, trigger, 0.2);
  const M = m[as] as typeof m.div;
  return (
    <M
      ref={ref as React.RefObject<HTMLDivElement>}
      className={className}
      initial={{ opacity: 0, y }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.9, delay, ease: EASE_SETTLE }}
    >
      {children}
    </M>
  );
}
