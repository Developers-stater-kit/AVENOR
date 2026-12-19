'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { JOURNAL_ENTRIES, SITE_CONTENT, getImageById } from '@/utils/data-content';
import { Container } from '@/components/layout/Container';
import { DatumReveal, FadeRise, ImageReveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import styles from './JournalTeaser.module.css';

export function JournalTeaser() {
  const { journalSection } = SITE_CONTENT;
  const lead = JOURNAL_ENTRIES[0]!;
  const side = JOURNAL_ENTRIES.slice(1, 3);
  const leadImg = getImageById(lead.imageId);

  return (
    <section className={styles.section} aria-label="Journal">
      <Container>
        <DatumReveal num={journalSection.num} label={journalSection.label} />

        <div className={styles.layout}>
          <Link href={`/journal/${lead.slug}`} className={styles.leadCard}>
            <ImageReveal className={styles.leadImgWrap}>
              <div className={styles.imgInner}>
                <Image
                  src={leadImg.src}
                  alt={leadImg.alt}
                  fill
                  sizes="(min-width:1280px) 737px, 100vw"
                  style={{ objectFit: 'cover', objectPosition: leadImg.objectPosition }}
                />
              </div>
            </ImageReveal>
            <FadeRise delay={0.08}>
              <span className={`t-label ${styles.meta}`}>
                {lead.category} · {lead.readTime}
              </span>
              <h2 className={`t-h3 ${styles.leadTitle}`} style={{ marginTop: 12 }}>
                {lead.title}
              </h2>
              <p className={`t-body ${styles.deck}`} style={{ marginTop: 12 }}>
                {lead.deck}
              </p>
            </FadeRise>
          </Link>

          <div className={styles.sideList}>
            {side.map((item, idx) => {
              const img = getImageById(item.imageId);
              return (
                <FadeRise key={item.slug} delay={0.1 + idx * 0.08}>
                  <Link href={`/journal/${item.slug}`} className={styles.sideCard}>
                    <div className={styles.sideImgWrap}>
                      <div className={styles.imgInner}>
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="(min-width:1280px) 180px, 96px"
                          style={{ objectFit: 'cover', objectPosition: img.objectPosition }}
                        />
                      </div>
                    </div>
                    <div className={styles.sideText}>
                      <span className={`t-label ${styles.meta}`}>{item.category}</span>
                      <h3 className={styles.sideTitle}>{item.title}</h3>
                    </div>
                  </Link>
                </FadeRise>
              );
            })}
          </div>
        </div>

        <FadeRise className={styles.allLinkWrap} delay={0.12}>
          <Button href="/journal" variant="text">
            {journalSection.allLink}
          </Button>
        </FadeRise>
      </Container>
    </section>
  );
}
