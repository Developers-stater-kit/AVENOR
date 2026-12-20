'use client';

import React, { useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import type { PlanTab } from '@/utils/data-content';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import { EASE_SETTLE } from '@/components/motion/Reveal';
import { FloorPlanSVG } from './FloorPlanSVG';
import styles from './Detail.module.css';

export function PlanSection({ plans }: { plans: PlanTab[] }) {
  const reduced = useAppReducedMotion();
  const [activeId, setActiveId] = useState(plans[0]?.id ?? '');
  const plan = plans.find((p) => p.id === activeId) ?? plans[0]!;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = plans[(i + (e.key === 'ArrowRight' ? 1 : -1) + plans.length) % plans.length]!;
    setActiveId(next.id);
    document.getElementById(`plan-tab-${next.id}`)?.focus();
  };

  return (
    <div className={styles.plans}>
      <div className={styles.planTabs} role="tablist" aria-label="Plans and sections">
        {plans.map((p, i) => {
          const on = p.id === plan.id;
          return (
            <button
              key={p.id}
              id={`plan-tab-${p.id}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="plan-panel"
              tabIndex={on ? 0 : -1}
              className={`${styles.planTab} ${on ? styles.planTabOn : ''}`}
              onClick={() => setActiveId(p.id)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="t-mono">{String(i + 1).padStart(2, '0')}</span>
              {p.label}
              {on ? <m.span layoutId="plan-tab-line" className={styles.planTabLine} transition={{ duration: 0.55, ease: EASE_SETTLE }} /> : null}
            </button>
          );
        })}
      </div>

      <div id="plan-panel" role="tabpanel" aria-labelledby={`plan-tab-${plan.id}`} className={styles.planGrid}>
        <figure className={styles.planDrawing}>
          <FloorPlanSVG title={plan.label} planId={plan.id} />
          <figcaption className="t-mono muted">{plan.caption}</figcaption>
        </figure>

        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={plan.id}
            className={styles.planInfo}
            initial={{ opacity: 0, y: reduced ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -8 }}
            transition={{ duration: reduced ? 0.15 : 0.45, ease: EASE_SETTLE }}
          >
            <h3 className={`t-h3 ${styles.planHeading}`}>{plan.heading}</h3>
            <table className={styles.table}>
              <caption className="sr-only">{plan.label} — areas</caption>
              <thead>
                <tr>
                  <th scope="col">Room</th>
                  <th scope="col" className={styles.right}>
                    Carpet area
                  </th>
                </tr>
              </thead>
              <tbody>
                {plan.rooms.map((r) => (
                  <tr key={r.room}>
                    <th scope="row">{r.room}</th>
                    <td className={`${styles.right} ${r.area.includes('[') ? styles.placeholder : ''}`}>{r.area}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <a href="#documents" className={`u-link ${styles.planDownload}`}>
              {plan.downloadLabel}
            </a>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
