'use client';

import React, { useEffect, useMemo, useState } from 'react';
import styles from './Forms.module.css';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/**
 * Preferred-date picker. Visits run Monday to Saturday; the earliest
 * selectable day is two days out so the team can prepare the drawings.
 * This records a preference — the date is confirmed by phone.
 */
export function VisitCalendar({ value, onChange }: { value: string; onChange: (label: string) => void }) {
  const [today, setToday] = useState<Date | null>(null);
  const [offset, setOffset] = useState(0);

  // Dates depend on the visitor's clock: compute after mount to keep SSR stable.
  useEffect(() => setToday(new Date()), []);

  const month = useMemo(() => {
    if (!today) return null;
    const first = new Date(today.getFullYear(), today.getMonth() + offset, 1);
    const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const startOffset = (first.getDay() + 6) % 7; // Monday-first
    const earliest = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2);
    const latest = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 75);
    return {
      name: `${MONTHS[first.getMonth()]} ${first.getFullYear()}`,
      year: first.getFullYear(),
      monthIndex: first.getMonth(),
      days,
      startOffset,
      isOpen: (d: number) => {
        const date = new Date(first.getFullYear(), first.getMonth(), d);
        return date.getDay() !== 0 && date >= earliest && date <= latest;
      },
    };
  }, [today, offset]);

  if (!month) return <div className={styles.calendar} aria-hidden="true" style={{ minHeight: 320 }} />;

  return (
    <div className={styles.calendar} role="group" aria-label="Preferred visit date">
      <div className={styles.calHead}>
        <span className={styles.calMonth}>{month.name}</span>
        <div className={styles.calNav}>
          <button type="button" className={styles.calNavBtn} disabled={offset === 0} aria-label="Previous month" onClick={() => setOffset((o) => Math.max(0, o - 1))}>
            ‹
          </button>
          <button type="button" className={styles.calNavBtn} disabled={offset >= 2} aria-label="Next month" onClick={() => setOffset((o) => Math.min(2, o + 1))}>
            ›
          </button>
        </div>
      </div>
      <div className={styles.calGrid}>
        {WEEKDAYS.map((w) => (
          <span key={w} className={styles.calWeekday} aria-hidden="true">
            {w}
          </span>
        ))}
        {Array.from({ length: month.startOffset }).map((_, i) => (
          <span key={`e${i}`} />
        ))}
        {Array.from({ length: month.days }).map((_, i) => {
          const d = i + 1;
          const open = month.isOpen(d);
          const label = `${d} ${month.name}`;
          const selected = value === label;
          return (
            <button
              key={d}
              type="button"
              disabled={!open}
              aria-pressed={selected}
              aria-label={label}
              className={`${styles.calDay} ${selected ? styles.calDayOn : ''}`}
              onClick={() => onChange(selected ? '' : label)}
            >
              {d}
            </button>
          );
        })}
      </div>
      <p className={styles.calNote}>Monday to Saturday · confirmed by phone</p>
    </div>
  );
}
