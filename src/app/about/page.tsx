import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { SITE_CONTENT, getImageById } from '@/utils/data-content';
import { Container, Datum } from '@/components/layout/Container';
import { PortraitPlaceholder } from '@/components/ui/PortraitPlaceholder';
import { Button } from '@/components/ui/Button';
import styles from './About.module.css';

export const metadata: Metadata = {
  title: 'About — AVENOR',
  description: 'We design the building first. Architecture, process and people.',
};

export default function AboutPage() {
  const { about, credibility } = SITE_CONTENT;
  const heroImg = getImageById('IMG-05-W');

  return (
    <div className={styles.page}>
      <Container>
        <div className={styles.titleRow}>
          <h1 className={`${styles.title} t-display`}>{about.heading}</h1>
          <p className={`${styles.note} t-body`}>{about.note}</p>
        </div>
      </Container>

      <div className={styles.heroImg}>
        <Image
          src={heroImg.src}
          alt={heroImg.alt}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: '50% 45%' }}
        />
      </div>

      <section className={styles.storyBand}>
        <Container>
          <Datum num={about.storyNum} label={about.storyLabel} />
          <div className={styles.storyGrid}>
            <p className={styles.pull}>{about.pullSentence}</p>
            <div className={styles.storyCopy}>
              {about.paragraphs.map((p) => (
                <p key={p} className="t-body">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className={`${styles.principlesBand} surface-dark`}>
        <Container>
          <Datum num={about.principlesNum} label={about.principlesLabel} surface="dark" />
          <div className={styles.principlesGrid}>
            {about.principles.map((item) => (
              <div key={item.numeral} className={styles.principleCard}>
                <span className={styles.pNum}>{item.numeral}</span>
                <h2 className={styles.pTitle}>{item.title}</h2>
                <p className={styles.pLine}>{item.line}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.processBand}>
        <Container>
          <Datum num={about.processNum} label={about.processLabel} />
          <h2 className="t-h2">{about.processHeading}</h2>
          <div className={styles.processGrid}>
            {about.process.map((step) => {
              const img = getImageById(step.imageId);
              return (
                <div key={step.num} className={styles.processCard}>
                  <span className={styles.processNum}>{step.num}</span>
                  <div className={styles.processImg}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width:1280px) 236px, 220px"
                      style={{ objectFit: 'cover', objectPosition: img.objectPosition }}
                    />
                  </div>
                  <h3 className={styles.processTitle}>{step.title}</h3>
                  <p className={styles.processLine}>{step.line}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className={styles.peopleBand}>
        <Container>
          <Datum num={about.peopleNum} label={about.peopleLabel} />
          <div className={styles.peopleGrid}>
            <h2 className={`${styles.peopleHeading} t-h3`}>{about.peopleHeading}</h2>
            <div className={styles.portraits}>
              {credibility.leadership.map((person) => (
                <PortraitPlaceholder
                  key={person.id}
                  id={person.id}
                  name={person.name}
                  role={person.role}
                  surface="light"
                />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className={`${styles.closingBand} surface-olive`}>
        <Container>
          <div className={styles.closingRow}>
            <h2 className={styles.closingHeading}>{about.closingHeading}</h2>
            <Button href="/contact" variant="primary" surface="dark">
              Arrange a private visit
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
