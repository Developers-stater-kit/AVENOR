'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * Stage — one source of truth for "may page content animate in yet?"
 *
 *   intro:      pending → playing → revealing → done   (opening sequence)
 *   transition: idle → covering → covered → revealing → idle   (route changes)
 *
 * `ready` becomes true the moment the stage starts opening onto the page, so
 * hero choreography can begin while the mask is still expanding.
 */

export type IntroPhase = 'pending' | 'playing' | 'revealing' | 'done';
export type TransitionPhase = 'idle' | 'covering' | 'covered' | 'revealing';

interface StageValue {
  intro: IntroPhase;
  setIntro: (p: IntroPhase) => void;
  transition: TransitionPhase;
  setTransition: (p: TransitionPhase) => void;
  ready: boolean;
}

const StageContext = createContext<StageValue>({
  intro: 'done',
  setIntro: () => {},
  transition: 'idle',
  setTransition: () => {},
  ready: true,
});

export function StageProvider({ children }: { children: React.ReactNode }) {
  const [intro, setIntroState] = useState<IntroPhase>('pending');
  const [transition, setTransitionState] = useState<TransitionPhase>('idle');

  const setIntro = useCallback((p: IntroPhase) => setIntroState(p), []);
  const setTransition = useCallback((p: TransitionPhase) => setTransitionState(p), []);

  const ready =
    (intro === 'revealing' || intro === 'done') &&
    transition !== 'covering' &&
    transition !== 'covered';

  // Mirrored onto <html> so CSS-driven entrances (the hero) can hold behind the curtain too.
  useEffect(() => {
    const hold = transition === 'covering' || transition === 'covered';
    if (hold) document.documentElement.dataset.stageHold = '';
    else delete document.documentElement.dataset.stageHold;
  }, [transition]);

  const value = useMemo(
    () => ({ intro, setIntro, transition, setTransition, ready }),
    [intro, setIntro, transition, setTransition, ready],
  );

  return <StageContext.Provider value={value}>{children}</StageContext.Provider>;
}

export function useStage(): StageValue {
  return useContext(StageContext);
}

/** True once the page's own entrance choreography may play. */
export function useStageReady(): boolean {
  return useContext(StageContext).ready;
}
