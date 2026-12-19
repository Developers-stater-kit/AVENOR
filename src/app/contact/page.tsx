import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { SITE_CONTENT, getImageById } from '@/utils/data-content';
import { Container } from '@/components/layout/Container';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import styles from './Contact.module.css';

export const metadata: Metadata = {
  title: 'Contact — AVENOR',
  description: 'Visit, call or write to arrange a private site appointment.',
};

export default function ContactPage() {
  const { contact, brand } = SITE_CONTENT;
  const img = getImageById('IMG-09');

  return (
    <section className={styles.page}>
      <Container>
        <h1 className={`${styles.heading} t-display`}>{contact.heading}</h1>

        <div className={styles.layout}>
          <div className={styles.infoCol}>
            <div className={styles.infoBlock}>
              <span className="t-label" style={{ color: 'var(--color-lichen)' }}>
                {contact.officeLabel}
              </span>
              <p className={styles.infoValue}>
                {brand.officeLine1}
                <br />
                {brand.officeLine2}
              </p>
            </div>

            <div className={styles.infoBlock}>
              <span className="t-label" style={{ color: 'var(--color-lichen)' }}>
                {contact.phoneLabel}
              </span>
              <p className={styles.infoValue}>{brand.phone}</p>
              <span className={styles.infoSub}>{brand.hours}</span>
            </div>

            <div className={styles.infoBlock}>
              <span className="t-label" style={{ color: 'var(--color-lichen)' }}>
                {contact.emailLabel}
              </span>
              <p className={styles.infoValue}>{brand.email}</p>
            </div>

            <div className={styles.imgWrap}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width:1280px) 411px, 100vw"
                style={{ objectFit: 'cover', objectPosition: '50% 60%' }}
              />
            </div>
          </div>

          <div className={styles.formCol}>
            <EnquiryForm surface="light" showCalendar />
          </div>
        </div>
      </Container>
    </section>
  );
}
