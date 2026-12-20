'use client';

import React from 'react';
import { SITE_CONTENT, getImageById } from '@/utils/data-content';
import { Fade, Lines, Words } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Media } from '@/components/ui/Media';
import styles from './Philosophy.module.css';

export function Philosophy() {
  const { philosophy: c } = SITE_CONTENT;

  return (
    <section id="philosophy" className={`${styles.section} surface-stone`} data-surface="light" aria-labelledby="philosophy-title">
      <div className="wrap">
        <SectionLabel num={c.num} label={c.label} />
        <div className={styles.head}>
          <Words as="h2" text={c.heading} className={`t-h2 ${styles.title}`} italicWords={['advertising']} />
          <Fade className={styles.intro}>
            <p className="t-lead">{c.intro}</p>
          </Fade>
        </div>

        <ol className={styles.list}>
          {c.principles.map((p, i) => {
            const main = getImageById(p.imageId);
            const detail = getImageById(p.detailImageId);
            const flip = i % 2 === 1;
            return (
              <li key={p.numeral} className={`${styles.item} ${flip ? styles.flip : ''}`}>
                <div className={styles.text}>
                  <Lines as="span" className={`t-num ${styles.numeral}`} lines={[p.numeral]} />
                  <Words as="h3" text={p.heading} className={`t-h3 ${styles.heading}`} />
                  <Fade>
                    <p className="t-body">{p.body}</p>
                  </Fade>
                  <Fade delay={0.1}>
                    <span className={`t-mono ${styles.material}`}>{p.material}</span>
                  </Fade>
                </div>

                <div className={styles.visual}>
                  <Media
                    image={main}
                    className={styles.main}
                    sizes="(min-width: 1024px) 44vw, 90vw"
                    parallax={8}
                    reveal={flip ? 'left' : 'up'}
                    cursor="View"
                  />
                  <Media
                    image={detail}
                    className={styles.detail}
                    sizes="(min-width: 1024px) 18vw, 40vw"
                    parallax={14}
                    reveal="up"
                    delay={0.25}
                  />
                  <span className={`t-mono ${styles.caption}`}>{main.caption}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
