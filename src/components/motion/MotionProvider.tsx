'use client';

import React, { createContext, useContext } from 'react';
import { LazyMotion, MotionConfig, useReducedMotion } from 'motion/react';

const ReducedMotionContext = createContext<boolean>(false);

export function useAppReducedMotion(): boolean {
  return useContext(ReducedMotionContext);
}

// Animation features arrive in their own chunk after hydration: the `m` components render
// immediately (server HTML is already in its initial state) and start animating once loaded.
const loadFeatures = () => import('./features').then((mod) => mod.default);

/**
 * Wraps the app in LazyMotion (domMax, loaded async) + MotionConfig (reducedMotion="user")
 * so the initial bundle stays light and every animation respects system motion preferences.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures}>
        <ReducedMotionContext.Provider value={prefersReduced}>{children}</ReducedMotionContext.Provider>
      </LazyMotion>
    </MotionConfig>
  );
}
