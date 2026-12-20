import React from 'react';
import type { Metadata } from 'next';
import { CITIES, DEVELOPMENTS, SITE_CONTENT, getImageById } from '@/utils/data-content';
import { PageHead } from '@/components/layout/PageHead';
import { Fade, Lines, ScrollWords, Words } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Media } from '@/components/ui/Media';
import { Button } from '@/components/ui/Button';
import { PortraitPlaceholder } from '@/components/ui/PortraitPlaceholder';
import styles from './About.module.css';

export const metadata: Metadata = {
  title: 'About — AVENOR',
  description: 'A residential developer that designs the building first. Story, principles, process and the people accountable.',
};

export default function AboutPage() {
  const { about, credibility, brand } = SITE_CONTENT;
  const hero = getImageById('IMG-05-W');

  return (
    <div className={styles.page}>
      <PageHead
        eyebrow={about.eyebrow}
        lines={[about.headingLine1, `*${about.headingLine2}*`]}
        intro={<p>{about.note}</p>}
        aside={
          <p className="t-mono muted">
            {String(DEVELOPMENTS.length).padStart(2, '0')} developments · {String(CITIES.length).padStart(2, '0')} cities
          </p>
        }
      />

      <div className={`${styles.heroWrap} surface-ivory`} data-surface="light">
        <figure className={styles.heroFig}>
          <Media image={hero} sizes="100vw" className={styles.heroImg} reveal="center" parallax={10} priority />
          <figcaption className="wrap t-mono muted">
            {hero.caption} · Concept visualisation
          </figcaption>
        </figure>
      </div>

      {/* 01 Story */}
      <section className={`${styles.section} surface-ivory`} data-surface="light" aria-labelledby="story-title">
        <div className="wrap">
          <SectionLabel num={about.storyNum} label={about.storyLabel} />
          <h2 id="story-title" className="sr-only">
            {about.storyLabel}
          </h2>
          <ScrollWords className={`t-statement ${styles.pull}`} segments={[about.pullSentence]} ariaLabel={about.pullSentence} />
          <div className={styles.storyCols}>
            {about.paragraphs.map((p, i) => (
              <Fade key={i} delay={i * 0.08}>
                <p className="t-body">{p}</p>
              </Fade>
            ))}
          </div>
        </div>
      </section>

      {/* 02 Principles */}
      <section className={`${styles.section} surface-charcoal`} data-surface="dark" aria-labelledby="principles-title">
        <div className="wrap">
          <SectionLabel num={about.principlesNum} label={about.principlesLabel} />
          <h2 id="principles-title" className="sr-only">
            {about.principlesLabel}
          </h2>
          <ol className={styles.principles}>
            {about.principles.map((p) => (
              <li key={p.numeral} className={styles.principle}>
                <span className={`t-mono ${styles.pNum}`}>{p.numeral}</span>
                <Lines as="h3" className={styles.pTitle} lines={[p.title]} />
                <Fade className={styles.pLine}>
                  <p className="t-body muted">{p.line}</p>
                </Fade>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 03 Process */}
      <section className={`${styles.section} surface-stone`} data-surface="light" aria-labelledby="process-title">
        <div className="wrap">
          <SectionLabel num={about.processNum} label={about.processLabel} />
          <Words as="h2" text={about.processHeading} className={`t-h2 ${styles.processTitle}`} />
          <ol className={styles.process}>
            {about.process.map((s, i) => (
              <li key={s.num} className={`${styles.step} ${i % 2 ? styles.stepLow : ''}`}>
                <Media image={s.imageId} sizes="(min-width: 1024px) 18vw, 70vw" className={styles.stepImg} delay={i * 0.06} />
                <span className="t-mono accent">{s.num}</span>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className="t-small muted">{s.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 People */}
      <section className={`${styles.section} surface-ivory`} data-surface="light" aria-labelledby="people-title">
        <div className="wrap">
          <SectionLabel num={about.peopleNum} label={about.peopleLabel} />
          <div className={styles.peopleHead}>
            <Words as="h2" text={about.peopleHeading} className="t-h2" />
            <p className="t-small muted">Leadership portraits are photographed on site and published with each person&rsquo;s consent.</p>
          </div>
          <span id="people-title" className="sr-only">
            {about.peopleLabel}
          </span>
          <div className={styles.people}>
            {credibility.leadership.map((p) => (
              <Fade key={p.id}>
                <PortraitPlaceholder id={p.id} name={p.name} role={p.role} />
              </Fade>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className={`${styles.closing} surface-olive`} data-surface="dark" aria-labelledby="about-close">
        <div className={`wrap ${styles.closingInner}`}>
          <Lines as="h2" id="about-close" className="t-h2" lines={[about.closingHeading]} />
          <div className={styles.closingActions}>
            <Button href="/contact" variant="solid">
              Arrange a private visit
            </Button>
            <Button href="/developments" variant="text">
              See the developments
            </Button>
          </div>
          <p className={`t-small muted ${styles.closingNote}`}>{brand.imageryNote}</p>
        </div>
      </section>
    </div>
  );
}
