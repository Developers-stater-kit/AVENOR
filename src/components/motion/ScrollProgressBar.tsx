'use client';

import React from 'react';
import { m, useScroll, useSpring } from 'motion/react';

/**
 * Razor-thin architectural Bronze scroll progress hairline pinned to top of viewport.
 * Smoothly tracks scrolling both down and back up.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        backgroundColor: 'var(--color-bronze)',
        transformOrigin: 'left center',
        scaleX,
        zIndex: 'calc(var(--z-header) + 2)',
        pointerEvents: 'none',
        willChange: 'transform',
      }}
    />
  );
}
