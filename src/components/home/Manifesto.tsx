'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { m, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { SITE_CONTENT, getImageById } from '@/utils/data-content';
import { Container } from '@/components/layout/Container';
import { DatumReveal, FadeRise } from '@/components/motion/Reveal';
import { ParallaxFrame } from '@/components/motion/ParallaxFrame';
import styles from './Manifesto.module.css';

interface ReadingLineProps {
  text: string;
  colClass: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}

function ReadingLine({ text, colClass, progress, start, end }: ReadingLineProps) {
  const color = useTransform(progress, [start, end], ['#B4AEA2', '#171A18']);
  const y = useTransform(progress, [start, end], [16, 0]);

  return (
    <span className={`${styles.lineItem} ${colClass} t-manifesto`}>
      <m.span style={{ color, y, display: 'inline-block', willChange: 'transform, color' }}>
        {text}
      </m.span>
    </span>
  );
}

interface ReadingWordProps {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}

function ReadingWord({ word, progress, start, end }: ReadingWordProps) {
  const color = useTransform(progress, [start, end], ['#B4AEA2', '#171A18']);
  return <m.span style={{ color }}>{word} </m.span>;
}

const COL_MAP: Record<number, string> = {
  1: styles.lineCol1 ?? '',
  2: styles.lineCol2 ?? '',
  3: styles.lineCol3 ?? '',
  4: styles.lineCol4 ?? '',
};

export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const { manifesto } = SITE_CONTENT;
  const img = getImageById('IMG-08');

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.4'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    restDelta: 0.001,
  });

  const allWords = manifesto.lines.map((l) => l.text).join(' ').split(' ');

  return (
    <section ref={ref} className={styles.section} aria-label="Manifesto">
      <Container>
        <div className={styles.stack}>
          <DatumReveal num={manifesto.num} label={manifesto.label} />

          <p className="sr-only">{manifesto.lines.map((l) => l.text).join(' ')}</p>

          <div className={styles.linesDesktop} aria-hidden="true">
            {manifesto.lines.map((line, i) => {
              const step = 1 / manifesto.lines.length;
              return (
                <ReadingLine
                  key={line.text}
                  text={line.text}
                  colClass={COL_MAP[line.colStart] ?? styles.lineCol1 ?? ''}
                  progress={smoothProgress}
                  start={i * step * 0.78}
                  end={Math.min(1, i * step * 0.78 + step * 1.15)}
                />
              );
            })}
          </div>

          <p className={`${styles.mobileCopy} t-manifesto`} aria-hidden="true">
            {allWords.map((word, idx) => {
              const start = (idx / allWords.length) * 0.78;
              return (
                <ReadingWord
                  key={`${word}-${idx}`}
                  word={word}
                  progress={smoothProgress}
                  start={start}
                  end={Math.min(1, start + 0.16)}
                />
              );
            })}
          </p>

          <div className={styles.bottomRow}>
            <ParallaxFrame className={styles.imageWrap} intensity={8}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width:1280px) 411px, 60vw"
                style={{ objectFit: 'cover', objectPosition: img.objectPosition }}
              />
            </ParallaxFrame>
            <FadeRise className={styles.note} delay={0.1}>
              <p className="t-body">{manifesto.note}</p>
            </FadeRise>
          </div>
        </div>
      </Container>
    </section>
  );
}
