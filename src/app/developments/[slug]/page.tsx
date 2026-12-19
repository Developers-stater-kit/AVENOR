import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  CITIES,
  DEVELOPMENTS,
  SITE_CONTENT,
  getDevelopmentBySlug,
  getImageById,
} from '@/utils/data-content';
import { Container, Datum } from '@/components/layout/Container';
import { DetailGallery } from '@/components/property/DetailGallery';
import { PlanSection } from '@/components/property/PlanSection';
import { CoordinatePlot } from '@/components/ui/CoordinatePlot';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import styles from '@/components/property/Detail.module.css';

export function generateStaticParams() {
  return DEVELOPMENTS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dev = getDevelopmentBySlug(slug);
  if (!dev) return { title: 'Development — AVENOR' };
  return {
    title: `${dev.name}, ${dev.city} — AVENOR`,
    description: dev.standfirst,
  };
}

export default async function DevelopmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dev = getDevelopmentBySlug(slug);
  if (!dev) notFound();

  const img2 = getImageById(dev.gallery[1] ?? 'IMG-02');
  const img10 = getImageById(dev.gallery[2] ?? 'IMG-10');
  const img7 = getImageById('IMG-07');
  const img8 = getImageById('IMG-08');
  const img12 = getImageById('IMG-12');
  const locImg = getImageById(dev.citySlug === 'bengaluru' ? 'IMG-09' : dev.cardImageId);

  return (
    <article className={styles.section}>
      <DetailGallery
        title={dev.name}
        imageIds={dev.gallery}
        objectPosition={dev.detailObjectPosition}
      />

      <Container>
        {/* Intro */}
        <div className={styles.introGrid} style={{ marginTop: 96 }}>
          <div className={styles.introLeft}>
            <Datum
              num={dev.id}
              label={`${dev.city} · ${SITE_CONTENT.brand.fictionalNote}`}
            />
            <h1 className="t-h1-detail">{dev.name}</h1>
            <p className={styles.standfirst}>{dev.standfirst}</p>
            <p className={styles.body}>{dev.body}</p>
          </div>

          <div className={styles.introRight}>
            <dl className={styles.facts}>
              {dev.facts.map((fact) => (
                <div key={fact.label} className={styles.factRow}>
                  <dt className={styles.factLabel}>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <Button href="/contact" variant="primary" fullWidth>
              Arrange a private visit
            </Button>
            <Button href="#documents" variant="text">
              Download brochure and plans
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className={styles.band}>
          <div className={styles.featuresGrid}>
            {dev.features.map((feat) => (
              <div key={feat.title} className={styles.featureCard}>
                <span className="t-numeral">{feat.numeral}</span>
                <h2 className={styles.featureTitle}>{feat.title}</h2>
                <p className={styles.featureText}>{feat.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Editorial image grid */}
        <div className={styles.band}>
          <div className={styles.imageGrid}>
            <div className={styles.igLeft}>
              <Image
                src={img2.src}
                alt={img2.alt}
                fill
                sizes="(min-width:1280px) 519px, 100vw"
                style={{ objectFit: 'cover', objectPosition: img2.objectPosition }}
              />
            </div>
            <div className={styles.igRight}>
              <div className={styles.igWide}>
                <Image
                  src={img10.src}
                  alt={img10.alt}
                  fill
                  sizes="(min-width:1280px) 737px, 100vw"
                  style={{ objectFit: 'cover', objectPosition: img10.objectPosition }}
                />
              </div>
              <div className={styles.igSubRow}>
                <div className={styles.igSquare}>
                  <Image
                    src={img7.src}
                    alt={img7.alt}
                    fill
                    sizes="(min-width:1280px) 360px, 50vw"
                    style={{ objectFit: 'cover', objectPosition: '55% 50%' }}
                  />
                </div>
                <div className={styles.igSquare}>
                  <Image
                    src={img8.src}
                    alt={img8.alt}
                    fill
                    sizes="(min-width:1280px) 360px, 50vw"
                    style={{ objectFit: 'cover', objectPosition: '50% 50%' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Plans */}
        <div id="plans" className={styles.band}>
          <Datum num="02" label="Plans" />
          <PlanSection plans={dev.plans} />
        </div>

        {/* Specification */}
        <div className={styles.band}>
          <Datum num="03" label="Specification" />
          <div className={styles.specGrid}>
            <div className={styles.specTableWrap}>
              <table className={styles.dataTable}>
                <thead>
                  <tr>
                    <th style={{ width: '26%' }}>Element</th>
                    <th>Specification</th>
                  </tr>
                </thead>
                <tbody>
                  {dev.specs.map((row) => (
                    <tr key={row.element}>
                      <td style={{ fontWeight: 500 }}>{row.element}</td>
                      <td className={row.placeholder ? styles.placeholderText : undefined}>
                        {row.spec}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={styles.specImgCol}>
              <div className={styles.specImg}>
                <Image
                  src={img12.src}
                  alt={img12.alt}
                  fill
                  sizes="302px"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <span className="t-caption" style={{ color: 'var(--color-lichen)' }}>
                {img12.caption}
              </span>
            </div>
          </div>
        </div>

        {/* Location */}
        <div id="location" className={styles.band}>
          <Datum num="04" label="Location" />
          <div className={styles.locGrid}>
            <div className={styles.locImg}>
              <Image
                src={locImg.src}
                alt={locImg.alt}
                fill
                sizes="(min-width:1280px) 519px, 100vw"
                style={{ objectFit: 'cover', objectPosition: locImg.objectPosition }}
              />
            </div>

            <div className={styles.locRight}>
              <h2 className="t-h3">{dev.locationHeading}</h2>
              <p className="t-body" style={{ color: 'var(--color-lichen)' }}>
                {dev.locationNote}
              </p>
              <table className={styles.dataTable}>
                <tbody>
                  {dev.travelTimes.map((t) => (
                    <tr key={t.place}>
                      <td>{t.place}</td>
                      <td className={`${styles.alignRight} ${styles.placeholderText}`}>
                        {t.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <CoordinatePlot cities={CITIES} activeSlug={dev.citySlug} size={220} />
            </div>
          </div>
        </div>

        {/* Documents */}
        <div id="documents" className={styles.band}>
          <Datum num="05" label="Documents" />
          <div className={styles.docsList}>
            {dev.documents.map((doc) => (
              <div key={doc.title} className={styles.docRow}>
                <span className={styles.docLeft}>
                  <Icon name="download" size={18} />
                  <span>{doc.title}</span>
                </span>
                <span className="t-info" style={{ color: 'var(--color-lichen)' }}>
                  {doc.meta}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* Closing band */}
      <div className={`${styles.closingBand} surface-olive`}>
        <Container>
          <div className={styles.closingGrid}>
            <h2 className={styles.closingHeading}>{dev.closingHeading}</h2>
            <div className={styles.closingActions}>
              <Button href="/contact" variant="primary" surface="dark">
                Arrange a private visit
              </Button>
              <Button
                href={`tel:${SITE_CONTENT.brand.phoneShort}`}
                variant="text"
                surface="dark"
              >
                Call {SITE_CONTENT.brand.phoneShort}
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </article>
  );
}
