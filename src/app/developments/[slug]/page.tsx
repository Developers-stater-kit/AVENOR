import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CITIES, DEVELOPMENTS, SITE_CONTENT, getDevelopmentBySlug, getImageById } from '@/utils/data-content';
import { Fade, Lines, Words } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Button } from '@/components/ui/Button';
import { Media } from '@/components/ui/Media';
import { CoordinatePlate } from '@/components/ui/CoordinatePlate';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { DetailGallery, DetailHero, DetailNav, NextDevelopment } from '@/components/developments/DetailParts';
import { PlanSection } from '@/components/developments/PlanSection';
import styles from '@/components/developments/Detail.module.css';

export function generateStaticParams() {
  return DEVELOPMENTS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const dev = getDevelopmentBySlug(slug);
  if (!dev) return { title: 'Development — AVENOR' };
  return {
    title: `${dev.name}, ${dev.city} — AVENOR`,
    description: dev.standfirst,
  };
}

const isPlaceholder = (v: string) => v.includes('[') || v.includes('—]');

export default async function DevelopmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dev = getDevelopmentBySlug(slug);
  if (!dev) notFound();

  const c = SITE_CONTENT.developmentDetail;
  const city = CITIES.find((x) => x.slug === dev.citySlug);
  const cityImg = getImageById(city?.imageId ?? dev.cardImageId);
  const specImg = getImageById('IMG-12');
  const idx = DEVELOPMENTS.findIndex((d) => d.slug === dev.slug);
  const next = DEVELOPMENTS[(idx + 1) % DEVELOPMENTS.length]!;

  const sections = [
    { id: 'overview', label: c.overviewLabel },
    { id: 'gallery', label: c.galleryLabel },
    { id: 'plans', label: c.plansLabel },
    { id: 'specification', label: c.specLabel },
    { id: 'location', label: c.locationLabel },
    { id: 'documents', label: c.documentsLabel },
  ];

  const facts = dev.facts.filter((f) => f.label !== 'Status');

  return (
    <article className={styles.page}>
      <DetailHero dev={dev} />
      <DetailNav sections={sections} name={dev.name} />

      {/* 01 Overview */}
      <section id="overview" className={`${styles.section} surface-ivory`} data-surface="light" aria-labelledby="overview-title">
        <div className="wrap">
          <SectionLabel num="01" label={c.overviewLabel} />
          <div className={styles.overview}>
            <div className={styles.overviewMain}>
              <Words as="h2" text={dev.standfirst} className={`t-statement ${styles.standfirst}`} />
              <h2 id="overview-title" className="sr-only">
                {dev.name} overview
              </h2>
              <Fade>
                <p className={`t-lead ${styles.body}`}>{dev.body}</p>
              </Fade>
              <Fade className={styles.overviewActions} delay={0.1}>
                <Button href="#enquire" variant="solid">
                  {c.visitCta}
                </Button>
                <Button href="#plans" variant="text">
                  {c.plansCta}
                </Button>
              </Fade>
            </div>
            <Fade as="dl" className={styles.facts} delay={0.1}>
              {facts.map((f) => (
                <div key={f.label} className={styles.fact}>
                  <dt>{f.label}</dt>
                  <dd className={isPlaceholder(f.value) ? styles.placeholder : undefined}>{f.value}</dd>
                </div>
              ))}
            </Fade>
          </div>

          <ol className={styles.features}>
            {dev.features.map((f, i) => (
              <Fade as="li" key={f.title} className={styles.feature} delay={i * 0.08}>
                <span className="t-num">{f.numeral.replace('.', '')}</span>
                <h3 className={`t-h4 ${styles.featureTitle}`}>{f.title}</h3>
                <p className="t-small muted">{f.text}</p>
              </Fade>
            ))}
          </ol>
        </div>
      </section>

      {/* 02 Gallery */}
      <section id="gallery" className={`${styles.section} ${styles.gallery} surface-charcoal`} data-surface="dark" aria-labelledby="gallery-title">
        <div className="wrap">
          <SectionLabel num="02" label={c.galleryLabel} />
          <div className={styles.galleryHead}>
            <Lines as="h2" id="gallery-title" className="t-h2" lines={[c.galleryHeading]} />
            <p className="t-small muted">{SITE_CONTENT.brand.imageryNote}</p>
          </div>
        </div>
        <DetailGallery dev={dev} />
      </section>

      {/* 03 Plans */}
      <section id="plans" className={`${styles.section} surface-stone`} data-surface="light" aria-labelledby="plans-title">
        <div className="wrap">
          <SectionLabel num="03" label={c.plansLabel} />
          <h2 id="plans-title" className="sr-only">
            {dev.name} plans and sections
          </h2>
          <PlanSection plans={dev.plans} />
        </div>
      </section>

      {/* 04 Specification */}
      <section id="specification" className={`${styles.section} surface-ivory`} data-surface="light" aria-labelledby="spec-title">
        <div className="wrap">
          <SectionLabel num="04" label={c.specLabel} />
          <div className={styles.spec}>
            <div className={styles.specMain}>
              <Lines as="h2" id="spec-title" className="t-h2" lines={[c.specHeading]} />
              <table className={styles.table}>
                <caption className="sr-only">{dev.name} specification</caption>
                <tbody>
                  {dev.specs.map((s) => (
                    <tr key={s.element}>
                      <th scope="row">{s.element}</th>
                      <td className={s.placeholder ? styles.placeholder : undefined}>{s.spec}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="t-small muted">{c.specNote}</p>
            </div>
            <figure className={styles.specFigure}>
              <Media image={specImg} sizes="(min-width: 1024px) 30vw, 100vw" className={styles.specImg} parallax={10} />
              <figcaption className="t-mono muted">
                {specImg.caption} · {c.studyNote}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 05 Location */}
      <section id="location" className={`${styles.section} surface-charcoal`} data-surface="dark" aria-labelledby="location-title">
        <div className="wrap">
          <SectionLabel num="05" label={c.locationLabel} />
          <div className={styles.location}>
            <div className={styles.locText}>
              <Words as="h2" text={dev.locationHeading} className={`t-h2 ${styles.locTitle}`} />
              <p className="t-body muted">{dev.locationNote}</p>
              <table className={styles.table}>
                <caption className="sr-only">Travel times from {dev.name}</caption>
                <tbody>
                  {dev.travelTimes.map((t) => (
                    <tr key={t.place}>
                      <th scope="row">{t.place}</th>
                      <td className={`${styles.right} ${isPlaceholder(t.value) ? styles.placeholder : ''}`}>{t.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {city ? <p className="t-mono muted">{city.coordLabel}</p> : null}
            </div>
            <div className={styles.locVisual}>
              <Media image={cityImg} sizes="(min-width: 1024px) 40vw, 100vw" className={styles.locImg} parallax={8} />
              <div className={styles.locPlate}>
                <CoordinatePlate active={dev.citySlug} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 Documents */}
      <section id="documents" className={`${styles.section} ${styles.docsSection} surface-ivory`} data-surface="light" aria-labelledby="docs-title">
        <div className="wrap">
          <SectionLabel num="06" label={c.documentsLabel} />
          <div className={styles.docs}>
            <div>
              <h2 id="docs-title" className="t-h3">
                {c.documentsLabel}
              </h2>
              <p className="t-small muted">{c.documentsNote}</p>
            </div>
            <ul className={styles.docList}>
              {dev.documents.map((d, i) => (
                <li key={d.title} className={styles.doc}>
                  <span className="t-mono accent">{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.docTitle}>{d.title}</span>
                  <span className={`t-mono ${styles.placeholder}`}>{d.meta}</span>
                  <a href="#enquire" className={`u-link ${styles.docAction}`}>
                    Request
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" className={`${styles.section} ${styles.enquire} surface-olive`} data-surface="dark" data-hide-mobile-bar aria-labelledby="enquire-title">
        <div className="wrap">
          <SectionLabel num="07" label={c.enquireLabel} />
          <div className={styles.enquireGrid}>
            <div className={styles.enquireText}>
              <Words as="h2" text={dev.closingHeading} className="t-h2" />
              <p className="t-body muted">{SITE_CONTENT.enquiry.body}</p>
              <span id="enquire-title" className="sr-only">
                Arrange a visit to {dev.name}
              </span>
            </div>
            <div className={styles.enquireForm}>
              <EnquiryForm idPrefix={`dev-${dev.slug}`} defaultDevelopment={dev.slug} />
            </div>
          </div>
        </div>
      </section>

      <NextDevelopment dev={next} />
    </article>
  );
}
