'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { m } from 'motion/react';
import { getImageById } from '@/utils/data-content';
import styles from './DragGallery.module.css';

/**
 * Horizontal gallery built on native scrolling (keyboard, trackpad and touch
 * all work), with mouse drag-to-pan and inertia layered on top for desktop.
 */
export function DragGallery({
  imageIds,
  label,
  onOpen,
  noteFor,
}: {
  imageIds: string[];
  label: string;
  onOpen?: (index: number) => void;
  /** Optional qualifier per image, e.g. 'Material study'. */
  noteFor?: (id: string) => string | null;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ active: false, startX: 0, startLeft: 0, lastX: 0, lastT: 0, v: 0, moved: 0 });
  const raf = useRef<number | null>(null);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }, []);

  useEffect(() => {
    update();
    const el = trackRef.current;
    el?.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el?.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [update]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !trackRef.current) return;
    if (raf.current) cancelAnimationFrame(raf.current);
    drag.current = { active: true, startX: e.clientX, startLeft: trackRef.current.scrollLeft, lastX: e.clientX, lastT: performance.now(), v: 0, moved: 0 };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active || !trackRef.current) return;
    const dx = e.clientX - d.startX;
    d.moved = Math.max(d.moved, Math.abs(dx));
    if (d.moved > 4 && !dragging) {
      setDragging(true);
      trackRef.current.setPointerCapture(e.pointerId);
    }
    trackRef.current.scrollLeft = d.startLeft - dx;
    const now = performance.now();
    d.v = (e.clientX - d.lastX) / Math.max(1, now - d.lastT);
    d.lastX = e.clientX;
    d.lastT = now;
  };

  const endDrag = () => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    setDragging(false);
    // Inertia
    let v = d.v * 16;
    const step = () => {
      const el = trackRef.current;
      if (!el || Math.abs(v) < 0.4) return;
      el.scrollLeft -= v;
      v *= 0.93;
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  const by = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: 'smooth' });
  };

  return (
    <div className={styles.root}>
      <div
        ref={trackRef}
        className={`${styles.track} ${dragging ? styles.dragging : ''}`}
        role="region"
        aria-label={label}
        tabIndex={0}
        data-cursor="Drag"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
      >
        {imageIds.map((id, i) => {
          const img = getImageById(id);
          const portrait = img.height > img.width;
          const content = (
            <>
              <span className={styles.frame} style={{ aspectRatio: `${img.width} / ${img.height}` }}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  draggable={false}
                  sizes={portrait ? '(min-width: 1024px) 26vw, 64vw' : '(min-width: 1024px) 46vw, 84vw'}
                  style={{ objectFit: 'cover', objectPosition: img.objectPosition }}
                />
              </span>
              <span className={styles.caption}>
                <span className="t-mono accent">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  {img.caption}
                  {noteFor?.(id) ? <span className="muted"> · {noteFor(id)}</span> : null}
                </span>
              </span>
            </>
          );
          return (
            <m.figure
              key={`${id}-${i}`}
              className={`${styles.item} ${portrait ? styles.portrait : styles.landscape}`}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, delay: Math.min(i, 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {onOpen ? (
                <button
                  type="button"
                  className={styles.open}
                  onClick={() => {
                    if (drag.current.moved > 6) return;
                    onOpen(i);
                  }}
                  aria-label={`Open image ${i + 1}: ${img.caption}`}
                  data-cursor="View"
                >
                  {content}
                </button>
              ) : (
                content
              )}
            </m.figure>
          );
        })}
      </div>

      <div className={`wrap ${styles.controls}`}>
        <span className={styles.bar} aria-hidden="true">
          <span className={styles.barFill} style={{ transform: `scaleX(${Math.max(0.06, progress)})` }} />
        </span>
        <div className={styles.buttons}>
          <button type="button" onClick={() => by(-1)} aria-label="Previous images" className={styles.btn}>
            <span className={styles.chevL} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => by(1)} aria-label="Next images" className={styles.btn}>
            <span className={styles.chevR} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
