'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { m, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react';
import { SITE_CONTENT, getImageById } from '@/utils/data-content';
import { Fade, Words } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import styles from './Lifestyle.module.css';

// Sunrise and sunset in Bengaluru are roughly 06:15 and 18:30 through the year.
const SUNRISE = 6.25;
const SUNSET = 18.5;
const toHours = (t: string) => {
  const [h, mm] = t.split(':').map(Number);
  return (h ?? 0) + (mm ?? 0) / 60;
};

function SunPath({ hour }: { hour: number }) {
  const t = Math.min(1, Math.max(0, (hour - SUNRISE) / (SUNSET - SUNRISE)));
  const night = hour > SUNSET || hour < SUNRISE;
  const a = Math.PI * (1 - t);
  const cx = 110 + Math.cos(a) * 90;
  const cy = 104 - Math.sin(a) * 90;
  return (
    <svg viewBox="0 0 220 124" className={styles.sun} aria-hidden="true">
      <line x1="4" x2="216" y1="104" y2="104" stroke="currentColor" strokeOpacity="0.5" />
      <path d="M20 104 A 90 90 0 0 1 200 104" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeDasharray="2 4" />
      {!night ? (
        <path
          d={`M20 104 A 90 90 0 0 1 ${cx.toFixed(2)} ${cy.toFixed(2)}`}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.2"
        />
      ) : null}
      <circle
        cx={night ? 200 : cx}
        cy={night ? 116 : cy}
        r={night ? 4 : 6}
        fill={night ? 'none' : 'var(--accent)'}
        stroke="var(--accent)"
        style={{ transition: 'cx 300ms linear, cy 300ms linear' }}
      />
      <text x="4" y="122" className={styles.sunTick}>E</text>
      <text x="210" y="122" className={styles.sunTick}>W</text>
    </svg>
  );
}

export function Lifestyle() {
  const { lifestyle: c } = SITE_CONTENT;
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  // Layout is chosen by CSS media query (no hydration shift); this flag only gates the scroll-driven JS.
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);
  const [hour, setHour] = useState(toHours(c.moments[0]!.time));

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    const measure = () => {
      setPinned(mq.matches);
      const track = trackRef.current;
      const vp = viewportRef.current;
      if (!track || !vp) return;
      setDistance(Math.max(0, track.scrollWidth - vp.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    mq.addEventListener('change', measure);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener('change', measure);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const eased = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(eased, [0, 1], [0, -distance]);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (!pinned) return;
    const n = c.moments.length;
    const idx = Math.min(n - 1, Math.max(0, Math.round(p * (n - 1))));
    setActive(idx);
    // Interpolate the clock continuously between moments.
    const f = p * (n - 1);
    const i0 = Math.floor(f);
    const i1 = Math.min(n - 1, i0 + 1);
    const h0 = toHours(c.moments[i0]!.time);
    const h1 = toHours(c.moments[i1]!.time);
    setHour(h0 + (h1 - h0) * (f - i0));
  });

  const moment = c.moments[active]!;

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} surface-ivory`}
      data-surface="light"
      style={{ ['--pin' as string]: `${distance}px` }}
      aria-labelledby="lifestyle-title"
    >
      <div className={styles.stage}>
        <div className={styles.header}>
          <SectionLabel num={c.num} label={c.label} />
          <Words as="h2" text={c.heading} className={`t-h2 ${styles.title}`} italicWords={['light.']} />
          <Fade>
            <p className="t-body muted">{c.intro}</p>
          </Fade>
          <div className={styles.clock} aria-hidden={!pinned}>
            <SunPath hour={hour} />
            <div className={styles.clockRow}>
              <span className={styles.clockTime}>{moment.time}</span>
              <span className="t-meta muted">IST · Bengaluru</span>
            </div>
          </div>
          <p className={`t-mono muted ${styles.note}`}>{c.note}</p>
        </div>

        <div ref={viewportRef} className={styles.viewport}>
          <m.div ref={trackRef} className={styles.track} style={pinned ? { x } : undefined}>
            {c.moments.map((mo, i) => {
              const img = getImageById(mo.imageId);
              const tall = i % 2 === 0;
              return (
                <figure key={mo.time} className={`${styles.card} ${tall ? styles.tall : styles.short} ${i === active && pinned ? styles.cardActive : ''}`}>
                  <div className={styles.cardHead}>
                    <span className={`t-mono ${styles.time}`}>{mo.time}</span>
                    <span className={styles.rule} />
                  </div>
                  <div className={styles.frame}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, 78vw"
                      style={{ objectFit: 'cover', objectPosition: img.objectPosition }}
                    />
                  </div>
                  <figcaption className={styles.cap}>
                    <span className="t-h4">{mo.title}</span>
                    <span className="t-small muted">{mo.caption}</span>
                  </figcaption>
                </figure>
              );
            })}
          </m.div>
        </div>
      </div>
    </section>
  );
}
