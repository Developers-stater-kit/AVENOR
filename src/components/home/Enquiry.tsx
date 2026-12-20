'use client';

import React from 'react';
import { SITE_CONTENT } from '@/utils/data-content';
import { Fade, Lines } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Media } from '@/components/ui/Media';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import styles from './Enquiry.module.css';

export function Enquiry() {
  const { enquiry: c, brand } = SITE_CONTENT;

  return (
    <section
      id="enquire"
      className={`${styles.section} surface-charcoal`}
      data-surface="dark"
      data-hide-mobile-bar
      aria-labelledby="enquire-title"
    >
      <div className="wrap">
        <SectionLabel num={c.num} label={c.label} />
        <div className={styles.grid}>
          <div className={styles.left}>
            <Lines
              as="h2"
              id="enquire-title"
              className={`t-h2 ${styles.title}`}
              lines={['Visit a building', <>before you <span className="t-italic">decide.</span></>]}
            />
            <Fade>
              <p className="t-lead muted">{c.body}</p>
            </Fade>
            <div className={styles.visual}>
              <Media image={c.imageId} className={styles.img} sizes="(min-width: 1024px) 24vw, 60vw" parallax={8} />
              <Fade className={styles.direct} delay={0.15}>
                <span className="t-meta muted">{c.directLabel}</span>
                <a href={`tel:${brand.phoneShort}`} className={`u-link ${styles.directLink}`}>
                  {brand.phone}
                </a>
                <a href={`mailto:${brand.email}`} className={`u-link ${styles.directLink}`}>
                  {brand.email}
                </a>
                <span className="t-small muted">{brand.hours}</span>
              </Fade>
            </div>
          </div>
          <Fade className={styles.right} delay={0.1}>
            <EnquiryForm idPrefix="home" />
          </Fade>
        </div>
      </div>
    </section>
  );
}
