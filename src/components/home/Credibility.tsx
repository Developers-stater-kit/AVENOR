'use client';

import React from 'react';
import Link from 'next/link';
import { m } from 'motion/react';
import { DEVELOPMENTS, SITE_CONTENT } from '@/utils/data-content';
import { Container } from '@/components/layout/Container';
import { DatumReveal, FadeRise, LineReveal } from '@/components/motion/Reveal';
import { StatusTag } from '@/components/ui/StatusTag';
import { PortraitPlaceholder } from '@/components/ui/PortraitPlaceholder';
import { Button } from '@/components/ui/Button';
import styles from './Credibility.module.css';

const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Credibility() {
  const { credibility } = SITE_CONTENT;

  return (
    <section className={`${styles.section} surface-dark`} aria-labelledby="credibility-heading">
      <Container>
        <div className={styles.stack}>
          <DatumReveal num={credibility.num} label={credibility.label} surface="dark" />

          <div className={styles.headingRow}>
            <h2 id="credibility-heading" className={`${styles.heading} t-h2`}>
              <LineReveal>{credibility.heading}</LineReveal>
            </h2>
            <FadeRise delay={0.1} className={styles.intro}>
              <p className="t-body">{credibility.intro}</p>
            </FadeRise>
          </div>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.colDev}>Development</th>
                  <th className={styles.colCity}>City</th>
                  <th className={styles.colRera}>RERA registration</th>
                  <th className={styles.colStatus}>Status</th>
                  <th className={styles.colHandover}>Handover</th>
                </tr>
              </thead>
              <tbody>
                {DEVELOPMENTS.map((dev, idx) => (
                  <m.tr
                    key={dev.slug}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.08 }}
                    transition={{ duration: 0.5, delay: idx * 0.05, ease: SETTLE }}
                  >
                    <td className={styles.colDev}>
                      <Link href={`/developments/${dev.slug}`}>{dev.name}</Link>
                    </td>
                    <td className={styles.colCity}>{dev.city}</td>
                    <td className={styles.colRera}>{dev.rera}</td>
                    <td className={styles.colStatus}>
                      <StatusTag status={dev.status} label={dev.statusLabel} surface="dark" />
                    </td>
                    <td className={styles.colHandover}>{dev.handover}</td>
                  </m.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.mobileLedger}>
            {DEVELOPMENTS.slice(0, 3).map((dev) => (
              <div key={dev.slug} className={styles.mobileRow}>
                <div className={styles.mobileTop}>
                  <span className={styles.mobileName}>{dev.name}</span>
                  <StatusTag status={dev.status} label={dev.statusLabel} surface="dark" />
                </div>
                <span className={styles.mobileSub}>{dev.city} · RERA [—]</span>
              </div>
            ))}
            <div className={styles.mobileAllLink}>
              <Button href="/developments" variant="text" surface="dark">
                {credibility.allRegistrationsLink}
              </Button>
            </div>
          </div>

          <div className={styles.leadershipRow}>
            <FadeRise className={styles.leadershipLead}>
              <span className={`t-label ${styles.leadershipLabel}`}>Leadership</span>
              <p className={styles.leadershipText}>{credibility.leadershipCaption}</p>
            </FadeRise>
            <div className={styles.portraits}>
              {credibility.leadership.map((person, idx) => (
                <FadeRise key={person.id} delay={idx * 0.07} y={28}>
                  <PortraitPlaceholder
                    id={person.id}
                    name={person.name}
                    role={person.role}
                    surface="dark"
                  />
                </FadeRise>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
