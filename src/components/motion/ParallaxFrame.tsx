'use client';

import React, { useEffect, useRef, useState } from 'react';
import { m, useScroll, useSpring, useTransform } from 'motion/react';
import { useAppReducedMotion } from './MotionProvider';

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  zoom?: boolean;
}

/**
 * GPU-composited scroll-linked parallax image frame.
 * Active on desktop (>= 768px) only; mobile renders statically per touch performance rules.
 */
export function ParallaxFrame({
  children,
  className = '',
  intensity = 7,
  zoom = true,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useAppReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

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
  const scale = useTransform(smooth, [0, 0.5, 1], zoom ? [1.12, 1.06, 1.12] : [1.1, 1.1, 1.1]);

  const active = isDesktop && !reduced;

  return (
    <div ref={ref} className={className} style={{ overflow: 'hidden', position: 'relative' }}>
      <m.div
        style={{
          position: 'absolute',
          inset: active ? `-${intensity + 4}% 0` : '0',
          y: active ? y : 0,
          scale: active ? scale : 1,
          willChange: active ? 'transform' : 'auto',
        }}
      >
        {children}
      </m.div>
    </div>
  );
}
