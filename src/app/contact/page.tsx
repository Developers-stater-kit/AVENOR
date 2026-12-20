import React from 'react';
import type { Metadata } from 'next';
import { DEVELOPMENTS, SITE_CONTENT } from '@/utils/data-content';
import { PageHead } from '@/components/layout/PageHead';
import { Fade } from '@/components/motion/Reveal';
import { TLink } from '@/components/motion/Transition';
import { Media } from '@/components/ui/Media';
import { StatusTag } from '@/components/ui/StatusTag';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import styles from './Contact.module.css';

export const metadata: Metadata = {
  title: 'Private consultation — AVENOR',
  description: 'Arrange a private, on-site visit with someone who knows the drawings. Or call or write.',
};

export default function ContactPage() {
  const { contact, brand } = SITE_CONTENT;
  const telHref = `tel:${brand.phoneShort.replace(/[^+\d]/g, '')}`;

  return (
    <div className={styles.page}>
      <PageHead eyebrow={contact.eyebrow} lines={[contact.headingLine1, `*${contact.headingLine2}*`]} intro={<p>{contact.intro}</p>} />

      <section className={`${styles.body} surface-ivory`} data-surface="light" aria-label="Contact details and visit request">
        <div className={`wrap ${styles.grid}`}>
          <aside className={styles.info}>
            <Fade as="dl" className={styles.details}>
              <div>
                <dt>{contact.phoneLabel}</dt>
                <dd>
                  <a href={telHref} className="u-link">
                    {brand.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt>{contact.emailLabel}</dt>
                <dd>
                  <a href={`mailto:${brand.email.replace(/[[\]]/g, '')}`} className="u-link">
                    {brand.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>{contact.officeLabel}</dt>
                <dd>
                  {brand.officeLine1}
                  <br />
                  {brand.officeLine2}
                </dd>
              </div>
              <div>
                <dt>{contact.hoursLabel}</dt>
                <dd>{brand.hours}</dd>
              </div>
            </Fade>

            <Fade className={styles.sites} delay={0.1}>
              <p className="t-meta muted">{contact.sitesLabel}</p>
              <ul>
                {DEVELOPMENTS.map((d) => (
                  <li key={d.slug}>
                    <TLink href={`/developments/${d.slug}`} className={styles.site}>
                      <span className={styles.siteName}>{d.name}</span>
                      <span className={styles.siteCity}>{d.city}</span>
                      <StatusTag status={d.status} label={d.statusLabel} />
                    </TLink>
                  </li>
                ))}
              </ul>
            </Fade>

            <Media image="IMG-09" sizes="(min-width: 1024px) 30vw, 100vw" className={styles.img} parallax={8} />
          </aside>

          <div className={styles.form}>
            <EnquiryForm showCalendar idPrefix="contact" />
          </div>
        </div>
      </section>
    </div>
  );
}
