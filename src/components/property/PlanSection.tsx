'use client';

import React, { useState } from 'react';
import { m, AnimatePresence } from 'motion/react';
import type { PlanTab } from '@/utils/data-content';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import { FloorPlanSVG } from './FloorPlanSVG';
import { Button } from '@/components/ui/Button';
import styles from './Detail.module.css';

const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface PlanSectionProps {
  plans: PlanTab[];
}

export function PlanSection({ plans }: PlanSectionProps) {
  const reduced = useAppReducedMotion();
  const [activeId, setActiveId] = useState(plans[0]?.id ?? 'type-a');
  const activePlan = plans.find((p) => p.id === activeId) ?? plans[0]!;

  return (
    <div className={styles.planGrid}>
      <div className={styles.planLeft}>
        <div className={styles.planTabs} role="tablist" aria-label="Floor plans">
          {plans.map((plan) => {
            const isSelected = plan.id === activePlan.id;
            return (
              <button
                key={plan.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                style={{ position: 'relative', borderBottomColor: 'transparent' }}
                className={`${styles.planTab} ${isSelected ? styles.planTabActive : ''}`.trim()}
                onClick={() => setActiveId(plan.id)}
              >
                {plan.label}
                {isSelected ? (
                  <m.span
                    layoutId="plan-tab-line"
                    transition={{ duration: reduced ? 0 : 0.3, ease: SETTLE }}
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: 0,
                      height: '2px',
                      backgroundColor: 'var(--color-carbon)',
                    }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <FloorPlanSVG title={activePlan.label} planId={activePlan.id} />
        <p className="t-caption" style={{ color: 'var(--color-lichen)' }}>
          {activePlan.caption}
        </p>
      </div>

      <AnimatePresence mode="wait">
        <m.div
          key={activePlan.id}
          className={styles.planRight}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: reduced ? 0.14 : 0.34, ease: SETTLE }}
        >
          <h3 className={styles.planHeading}>{activePlan.heading}</h3>

          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>Room</th>
                <th className={styles.alignRight}>Carpet area</th>
              </tr>
            </thead>
            <tbody>
              {activePlan.rooms.map((row) => (
                <tr key={row.room}>
                  <td>{row.room}</td>
                  <td className={`${styles.alignRight} ${styles.placeholderText}`}>{row.area}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <Button href="#documents" variant="text">
            {activePlan.downloadLabel}
          </Button>
        </m.div>
      </AnimatePresence>
    </div>
  );
}
