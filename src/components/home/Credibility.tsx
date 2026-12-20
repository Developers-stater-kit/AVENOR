'use client';

import React from 'react';
import { DEVELOPMENTS, SITE_CONTENT } from '@/utils/data-content';
import { Fade, Words } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { StatusTag } from '@/components/ui/StatusTag';
import { Media } from '@/components/ui/Media';
import { PortraitPlaceholder } from '@/components/ui/PortraitPlaceholder';
import { TLink } from '@/components/motion/Transition';
import styles from './Credibility.module.css';

export function Credibility() {
  const { credibility: c, about } = SITE_CONTENT;

  return (
    <section className={`${styles.section} surface-stone`} data-surface="light" aria-labelledby="trust-title">
      <div className="wrap">
        <SectionLabel num={c.num} label={c.label} />
        <div className={styles.head}>
          <Words as="h2" text={c.heading} className={`t-h2 ${styles.title}`} italicWords={['not']} />
          <Fade className={styles.intro}>
            <p className="t-lead">{c.intro}</p>
          </Fade>
        </div>

        <div className={styles.grid}>
          <Fade className={styles.ledger}>
            <h3 className="t-meta">{c.registerLabel}</h3>
            <div className={styles.tableWrap} role="region" aria-label={c.registerLabel} tabIndex={0}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">Development</th>
                    <th scope="col">City</th>
                    <th scope="col">Status</th>
                    <th scope="col">RERA registration</th>
                  </tr>
                </thead>
                <tbody>
                  {DEVELOPMENTS.map((d) => (
                    <tr key={d.slug}>
                      <th scope="row">
                        <TLink href={`/developments/${d.slug}`} className="u-link">
                          {d.name}
                        </TLink>
                      </th>
                      <td>{d.city}</td>
                      <td>
                        <StatusTag status={d.status} label={d.statusLabel} />
                      </td>
                      <td className={`t-mono ${styles.pending}`}>{d.rera}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Fade>

          <Fade className={styles.side} delay={0.1}>
            <h3 className="t-meta">{c.credentialsLabel}</h3>
            <ul className={styles.creds}>
              {c.credentials.map((cr) => (
                <li key={cr.title}>
                  <span className={`${styles.mark} ${cr.verified ? styles.markOn : ''}`} aria-hidden="true" />
                  <span className={styles.credTitle}>{cr.title}</span>
                  <span className={cr.verified ? styles.credValue : `t-mono ${styles.pending}`}>{cr.value}</span>
                  <span className="sr-only">{cr.verified ? 'Verified' : 'Awaiting verification'}</span>
                </li>
              ))}
            </ul>

            <figure className={styles.quote}>
              <span className="t-meta muted">{c.residentsLabel}</span>
              <blockquote className={`t-quote ${styles.quoteText}`}>{c.residentQuote}</blockquote>
              <figcaption className="t-small muted">
                {c.residentName} · {c.residentContext}
              </figcaption>
            </figure>
          </Fade>
        </div>

        <div className={styles.process}>
          <h3 className="t-meta">{c.processLabel}</h3>
          <ol className={styles.steps}>
            {about.process.map((s, i) => (
              <li key={s.num} className={styles.step}>
                <Media image={s.imageId} className={styles.stepImg} sizes="(min-width: 1024px) 18vw, 45vw" delay={i * 0.08} />
                <div className={styles.stepText}>
                  <span className="t-mono accent">{s.num}</span>
                  <span className={styles.stepTitle}>{s.title}</span>
                  <span className="t-small muted">{s.line}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.people}>
          <div className={styles.peopleHead}>
            <h3 className="t-meta">{c.peopleLabel}</h3>
            <p className="t-small muted">{c.peopleNote}</p>
          </div>
          <ul className={styles.peopleGrid}>
            {c.leadership.map((p) => (
              <li key={p.id}>
                <PortraitPlaceholder id={p.id} name={p.name} role={p.role} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
