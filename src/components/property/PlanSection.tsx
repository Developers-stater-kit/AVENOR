'use client';

import React, { useState } from 'react';
import type { PlanTab } from '@/utils/data-content';
import { FloorPlanSVG } from './FloorPlanSVG';
import { Button } from '@/components/ui/Button';
import styles from './Detail.module.css';

interface PlanSectionProps {
  plans: PlanTab[];
}

export function PlanSection({ plans }: PlanSectionProps) {
  const [activeId, setActiveId] = useState(plans[0]?.id ?? 'type-a');
  const activePlan = plans.find((p) => p.id === activeId) ?? plans[0]!;

  return (
    <div className={styles.planGrid}>
      <div className={styles.planLeft}>
        <div className={styles.planTabs} role="tablist" aria-label="Floor plans">
          {plans.map((plan) => (
            <button
              key={plan.id}
              type="button"
              role="tab"
              aria-selected={plan.id === activePlan.id}
              className={`${styles.planTab} ${plan.id === activePlan.id ? styles.planTabActive : ''}`.trim()}
              onClick={() => setActiveId(plan.id)}
            >
              {plan.label}
            </button>
          ))}
        </div>

        <FloorPlanSVG title={activePlan.label} planId={activePlan.id} />
        <p className="t-caption" style={{ color: 'var(--color-lichen)' }}>
          {activePlan.caption}
        </p>
      </div>

      <div className={styles.planRight}>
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
      </div>
    </div>
  );
}
