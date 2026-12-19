'use client';

import React, { useRef } from 'react';
import { m, useScroll, useSpring, useTransform } from 'motion/react';

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  zoom?: boolean;
}

/**
 * GPU-composited scroll-linked parallax image frame.
 * Images remain visible immediately and glide smoothly both scrolling down and up.
 */
export function ParallaxFrame({
  children,
  className = '',
  intensity = 8,
  zoom = true,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });
  const y = useTransform(smooth, [0, 1], [`-${intensity}%`, `${intensity}%`]);
  const scale = useTransform(smooth, [0, 0.5, 1], zoom ? [1.14, 1.07, 1.14] : [1.12, 1.12, 1.12]);

  return (
    <div ref={ref} className={className} style={{ overflow: 'hidden', position: 'relative' }}>
      <m.div
        style={{
          position: 'absolute',
          inset: `-${intensity + 4}% 0`,
          y,
          scale,
          willChange: 'transform',
        }}
      >
        {children}
      </m.div>
    </div>
  );
}
