'use client';

import React from 'react';
import { SITE_CONTENT } from '@/utils/data-content';
import { Container } from '@/components/layout/Container';
import { DatumReveal, FadeRise, LineReveal } from '@/components/motion/Reveal';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import styles from './Enquiry.module.css';

export function Enquiry() {
  const { enquiry, brand } = SITE_CONTENT;

  return (
    <section id="enquire" className={`${styles.section} surface-olive`} aria-labelledby="enquire-heading">
      <Container>
        <DatumReveal num={enquiry.num} label={enquiry.label} surface="dark" />

        <div className={styles.layout}>
          <div className={styles.statementCol}>
            <h2 id="enquire-heading" className="t-h2-statement">
              <LineReveal>{enquiry.heading}</LineReveal>
            </h2>
            <FadeRise delay={0.08}>
              <p className={`t-body ${styles.body}`}>{enquiry.body}</p>
            </FadeRise>

            <FadeRise delay={0.14} className={styles.contacts}>
              <span className={styles.contactLine}>
                <Icon name="phone" size={18} />
                <span>{brand.phone}</span>
              </span>
              <span className={styles.contactLine}>
                <Icon name="mail" size={18} />
                <span>{brand.email}</span>
              </span>
              <span className={styles.contactLine}>
                <Icon name="pin" size={18} />
                <span>{brand.officeShort}</span>
              </span>
            </FadeRise>

            <FadeRise delay={0.2}>
              <Button href="/developments/antara#documents" variant="text" surface="dark">
                {enquiry.brochureLink}
              </Button>
            </FadeRise>
          </div>

          <FadeRise className={styles.formCol} delay={0.12}>
            <EnquiryForm surface="dark" />
          </FadeRise>
        </div>
      </Container>
    </section>
  );
}
