'use client';

import React, { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import styles from './Forms.module.css';

interface VisitCalendarProps {
  value: string;
  onChange: (label: string) => void;
}

const MONTHS = [
  { name: 'January 2027', days: 31, startOffset: 5, available: [9, 12, 14, 16, 19, 21, 23, 26, 28, 30] },
  { name: 'February 2027', days: 28, startOffset: 1, available: [2, 4, 6, 9, 11, 13, 18, 20, 25, 27] },
];

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export function VisitCalendar({ value, onChange }: VisitCalendarProps) {
  const [monthIdx, setMonthIdx] = useState(0);
  const month = MONTHS[monthIdx]!;

  return (
    <div className={styles.calendar} role="group" aria-label="Preferred visit date">
      <div className={styles.calHeader}>
        <span className={styles.calMonth}>{month.name}</span>
        <div className={styles.calNav}>
          <button
            type="button"
            className={styles.calNavBtn}
            disabled={monthIdx === 0}
            aria-label="Previous month"
            onClick={() => setMonthIdx((m) => Math.max(0, m - 1))}
          >
            <Icon name="arrow-left" size={16} />
          </button>
          <button
            type="button"
            className={styles.calNavBtn}
            disabled={monthIdx === MONTHS.length - 1}
            aria-label="Next month"
            onClick={() => setMonthIdx((m) => Math.min(MONTHS.length - 1, m + 1))}
          >
            <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>

      <div className={styles.calGrid}>
        {WEEKDAYS.map((wd) => (
          <span key={wd} className={styles.calWeekday}>
            {wd}
          </span>
        ))}
        {Array.from({ length: month.startOffset }).map((_, i) => (
          <span key={`empty-${i}`} />
        ))}
        {Array.from({ length: month.days }).map((_, i) => {
          const day = i + 1;
          const isAvail = month.available.includes(day);
          const label = `${day} ${month.name}`;
          const isSelected = value === label;

          return (
            <button
              key={day}
              type="button"
              disabled={!isAvail}
              aria-pressed={isSelected}
              className={`${styles.calDay} ${
                isSelected
                  ? styles.calDaySelected
                  : isAvail
                    ? styles.calDayAvail
                    : styles.calDayDisabled
              }`.trim()}
              onClick={() => onChange(label)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
