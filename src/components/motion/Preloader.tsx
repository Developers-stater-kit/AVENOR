'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate } from 'motion/react';
import { useStage } from './Stage';
import styles from './Preloader.module.css';

/**
 * AVENOR opening sequence — the brand signature.
 *
 *   A  The wordmark is drafted in thin lines.
 *   B  E-N-O-R withdraw; the AV monogram moves to centre and gains weight.
 *      A datum line is drawn through its baseline, naming the five cities.
 *   C  The monogram's strokes become windows onto the hero photograph.
 *   D  The camera flies through the A's crossbar into the full-screen page.
 *
 * html[data-intro] is set by an inline script before first paint:
 *   'play' (homepage load/reload, or first landing elsewhere in the session)
 *   'skip' (back/forward, later inner-page loads, reduced motion).
 * Any key, click, touch or wheel skips straight to the page.
 */

type Tween = { stop: () => void; then: (cb: () => void) => Promise<void> };

const SESSION_KEY = 'avenor-intro';
const CITIES = ['Bengaluru', 'Mumbai', 'Pune', 'Ahmedabad', 'Alibaug'];
const EASE_DRAW: [number, number, number, number] = [0.65, 0, 0.35, 1];
const EASE_SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];

/** Wordmark placement for a viewport: width W, px-per-unit u, group transform. */
function layoutFor(vw: number, vh: number) {
  const mobile = vw < 640;
  const W = Math.min(660, vw * (mobile ? 0.8 : 0.54));
  const u = W / 528;
  return {
    mobile,
    u,
    transform: `translate(${vw / 2 - 256 * u} ${vh / 2 - 50 * u}) scale(${u})`,
  };
}

function wait(ms: number) {
  return new Promise<void>((r) => window.setTimeout(r, ms));
}

function setIntroAttr(v: 'play' | 'reveal' | 'done' | 'skip') {
  document.documentElement.dataset.intro = v;
}

async function heroMediaReady(maxWait: number) {
  const img = document.querySelector<HTMLImageElement>('[data-intro-media] img');
  if (!img) return;
  if (img.complete && img.naturalWidth > 0) return;
  await Promise.race([img.decode().catch(() => undefined), wait(maxWait)]);
}

export function Preloader() {
  const { setIntro } = useStage();
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null);
  const [mounted, setMounted] = useState(true);

  const rootRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<SVGGElement>(null);
  const avRef = useRef<SVGGElement>(null);
  const restRef = useRef<SVGGElement>(null);
  const maskAvRef = useRef<SVGGElement>(null);
  const maskLayerRef = useRef<SVGGElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLDivElement>(null);

  // Decide whether to play.
  useEffect(() => {
    const mode = document.documentElement.dataset.intro;
    if (mode !== 'play') {
      setIntro('done');
      setMounted(false);
      return;
    }
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      /* private mode: play once per load */
    }
    setIntro('playing');
    setDims({ w: window.innerWidth, h: window.innerHeight });
  }, [setIntro]);

  // Run the sequence.
  useEffect(() => {
    if (!dims) return;
    const root = rootRef.current;
    const word = wordRef.current;
    const av = avRef.current;
    const rest = restRef.current;
    const maskAv = maskAvRef.current;
    const maskLayer = maskLayerRef.current;
    const line = lineRef.current;
    const cap = capRef.current;
    if (!root || !word || !av || !rest || !maskAv || !maskLayer || !line || !cap) return;

    const { w: vw, h: vh } = dims;
    const { mobile, u } = layoutFor(vw, vh);
    const T = mobile ? 0.82 : 1; // tempo
    const K = Math.min(vh * 0.3, vw * 0.44) / (100 * u); // monogram scale
    const baselineY = vh / 2 + 50 * u * K;

    // AV transform in wordmark units: move to centre, scale about its own centre,
    // then (for the fly-through) zoom about the crossbar centre.
    const avTransform = (dx: number, k: number, z: number) =>
      `translate(${dx} 0) translate(51 50) scale(${k}) translate(-51 -50) translate(34 64) scale(${z}) translate(-34 -64)`;

    // How far to zoom so one stroke of the crossbar covers the viewport.
    const strokePx = 10 * u * K;
    const Z = ((Math.max(vw, vh) * 1.6) / strokePx) * 1.15;

    // The V's mitred point drops below the baseline; sit the datum just under it.
    const miter = 10 * u * K * 1.7;
    line.style.top = `${baselineY + miter}px`;
    cap.style.top = `${baselineY + miter + (mobile ? 16 : 22)}px`;

    const tweens = new Set<Tween>();
    let cancelled = false;
    let finished = false;

    const run = (from: number, to: number, duration: number, ease: typeof EASE_DRAW, onUpdate: (v: number) => void, delay = 0) => {
      const t = animate(from, to, { duration: duration * T, ease, delay: delay * T, onUpdate }) as unknown as Tween;
      tweens.add(t);
      return t;
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      setIntroAttr('done');
      setIntro('done');
      setMounted(false);
    };

    const skip = () => {
      if (cancelled || finished) return;
      cancelled = true;
      tweens.forEach((t) => t.stop());
      setIntroAttr('reveal');
      setIntro('revealing');
      root.style.transition = 'opacity 520ms cubic-bezier(0.16,1,0.3,1)';
      root.style.opacity = '0';
      window.setTimeout(finish, 560);
    };

    const sequence = async () => {
      // A — draft the wordmark.
      const draws = Array.from(word.querySelectorAll<SVGGeometryElement>('[data-draw]'));
      draws.forEach((el, i) => {
        run(1, 0, 0.62, EASE_DRAW, (v) => el.setAttribute('stroke-dashoffset', String(v)), 0.18 + i * 0.035);
      });
      await wait((0.18 + 0.62 + draws.length * 0.035) * 1000 * T);
      if (cancelled) return;

      // B — withdraw E N O R; centre and weight the monogram; draw the datum.
      run(0, 1, 0.5, EASE_SETTLE, (v) => {
        rest.setAttribute('opacity', String(1 - v));
        rest.setAttribute('transform', `translate(${v * 26} 0)`);
      });
      run(0, 1, 0.86, EASE_CURTAIN, (v) => {
        av.setAttribute('transform', avTransform(205 * v, 1 + (K - 1) * v, 1));
        maskAv.setAttribute('transform', avTransform(205 * v, 1 + (K - 1) * v, 1));
        av.setAttribute('stroke-width', String(6 + 3 * v));
        maskAv.setAttribute('stroke-width', String(6 + 3 * v));
      }, 0.12);
      run(0, 1, 0.8, EASE_CURTAIN, (v) => {
        line.style.transform = `scaleX(${v})`;
      }, 0.5);
      run(0, 1, 0.6, EASE_SETTLE, (v) => {
        cap.style.opacity = String(v);
        cap.style.transform = `translateY(${(1 - v) * 8}px)`;
      }, 0.78);
      await wait(1.3 * 1000 * T);
      if (cancelled) return;

      // Never reveal a blank page: wait (briefly) for the hero photograph.
      await heroMediaReady(1600);
      if (cancelled) return;

      // C — the strokes become windows onto the photograph.
      root.style.backgroundColor = 'transparent';
      maskLayer.style.display = 'inline';
      run(1, 0, 0.42, EASE_SETTLE, (v) => av.setAttribute('opacity', String(v)));
      await wait(0.62 * 1000 * T);
      if (cancelled) return;

      // D — fly through the crossbar.
      setIntroAttr('reveal');
      setIntro('revealing');
      run(1, 0, 0.34, EASE_SETTLE, (v) => {
        line.style.opacity = String(v);
        cap.style.opacity = String(v);
      });
      const lnZ = Math.log(Z);
      await run(0, 1, 1.05, EASE_CURTAIN, (v) => {
        maskAv.setAttribute('transform', avTransform(205, K, Math.exp(lnZ * v)));
      });
      if (cancelled) return;
      finish();
    };

    const onInterrupt = (e: Event) => {
      if (e instanceof KeyboardEvent && (e.key === 'Shift' || e.key === 'Tab')) return;
      skip();
    };
    const opts = { passive: true } as const;
    window.addEventListener('keydown', onInterrupt);
    window.addEventListener('pointerdown', onInterrupt, opts);
    window.addEventListener('wheel', onInterrupt, opts);
    window.addEventListener('touchmove', onInterrupt, opts);

    // Never trap the visitor: hard ceiling on the whole sequence.
    const failsafe = window.setTimeout(skip, 7000);

    sequence().catch(skip);

    return () => {
      window.clearTimeout(failsafe);
      window.removeEventListener('keydown', onInterrupt);
      window.removeEventListener('pointerdown', onInterrupt);
      window.removeEventListener('wheel', onInterrupt);
      window.removeEventListener('touchmove', onInterrupt);
      tweens.forEach((t) => t.stop());
    };
  }, [dims, setIntro]);

  if (!mounted) return null;

  return (
    <div ref={rootRef} className={styles.root} aria-hidden="true">
      {dims ? (
        <>
          <svg
            className={styles.svg}
            width={dims.w}
            height={dims.h}
            viewBox={`0 0 ${dims.w} ${dims.h}`}
            fill="none"
          >
            <defs>
              <mask id="avenor-intro-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={dims.w} height={dims.h}>
                <rect width={dims.w} height={dims.h} fill="white" />
                <g transform={layoutFor(dims.w, dims.h).transform}>
                  <g ref={maskAvRef} stroke="black" strokeWidth={6} strokeLinecap="square" strokeLinejoin="miter" strokeMiterlimit={10}>
                    <polyline points="0,100 34,0 68,100 102,0" />
                    <line x1="13" y1="64" x2="55" y2="64" />
                  </g>
                </g>
              </mask>
            </defs>

            {/* Phase C/D: charcoal field with the monogram cut out of it */}
            <g ref={maskLayerRef} style={{ display: 'none' }}>
              <rect width={dims.w} height={dims.h} fill="var(--charcoal-950)" mask="url(#avenor-intro-mask)" />
            </g>

            {/* Phase A/B: the drawn wordmark */}
            <g
              ref={wordRef}
              transform={layoutFor(dims.w, dims.h).transform}
              stroke="var(--ivory-100)"
              strokeLinecap="square"
              strokeLinejoin="miter"
              strokeMiterlimit={10}
            >
              <g ref={avRef} strokeWidth={6}>
                <polyline data-draw points="0,100 34,0 68,100 102,0" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} />
                <line data-draw x1="13" y1="64" x2="55" y2="64" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} />
              </g>
              <g ref={restRef} strokeWidth={6}>
                <line data-draw x1="137" y1="0" x2="137" y2="100" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} />
                <line data-draw x1="137" y1="5" x2="188" y2="5" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} />
                <line data-draw x1="137" y1="50" x2="188" y2="50" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} />
                <line data-draw x1="137" y1="95" x2="188" y2="95" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} />
                <polyline data-draw points="223,100 223,2 283,98 283,0" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} />
                <circle data-draw cx="368" cy="50" r="45" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} transform="rotate(-90 368 50)" />
                <path data-draw d="M453,100 V5 H486 A22.5 22.5 0 0 1 486,50 H453" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} />
                <line data-draw x1="478" y1="50" x2="512" y2="100" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} />
              </g>
            </g>
          </svg>

          <div ref={lineRef} className={styles.datum} />
          <div ref={capRef} className={styles.caption}>
            {CITIES.map((c, i) => (
              <React.Fragment key={c}>
                {i > 0 ? <span className={styles.sep} /> : null}
                <span>{c}</span>
              </React.Fragment>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
