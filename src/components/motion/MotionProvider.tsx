'use client';

import React, { createContext, useContext } from 'react';
import { LazyMotion, MotionConfig, domAnimation, useReducedMotion } from 'motion/react';

const ReducedMotionContext = createContext<boolean>(false);

export function useAppReducedMotion(): boolean {
  return useContext(ReducedMotionContext);
}

/**
 * Wraps the app in LazyMotion (domAnimation, strict) + MotionConfig (reducedMotion="user")
 * so bundles stay light and every animation respects system motion preferences.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <ReducedMotionContext.Provider value={prefersReduced}>
          {children}
        </ReducedMotionContext.Provider>
      </LazyMotion>
    </MotionConfig>
  );
}
