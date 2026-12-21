'use client';

import React, { createContext, useContext } from 'react';
import { LazyMotion, MotionConfig, domMax, useReducedMotion } from 'motion/react';

const ReducedMotionContext = createContext<boolean>(false);

export function useAppReducedMotion(): boolean {
  return useContext(ReducedMotionContext);
}

/**
 * Wraps the app in LazyMotion (domMax) + MotionConfig (reducedMotion="user") so every animation
 * respects system motion preferences. domMax adds layout animation (layoutId tab underlines).
 *
 * Features are loaded synchronously on purpose: with an async loader, an element whose
 * animation target changes before the chunk arrives (e.g. an image already in view on load)
 * never animates and stays masked.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax}>
        <ReducedMotionContext.Provider value={prefersReduced}>{children}</ReducedMotionContext.Provider>
      </LazyMotion>
    </MotionConfig>
  );
}
