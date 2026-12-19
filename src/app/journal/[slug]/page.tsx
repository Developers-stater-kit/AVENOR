import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  JOURNAL_ENTRIES,
  getImageById,
  getJournalBySlug,
  getNextJournalEntries,
} from '@/utils/data-content';
import { Container } from '@/components/layout/Container';
import { SunPathSVG } from '@/components/journal/SunPathSVG';
import styles from '@/components/journal/Journal.module.css';

export function generateStaticParams() {
  return JOURNAL_ENTRIES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalBySlug(slug);
  if (!entry) return { title: 'Journal — AVENOR' };
  return { title: `${entry.title} — AVENOR`, description: entry.deck };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getJournalBySlug(slug);
  if (!entry) notFound();

  const leadImg = getImageById(entry.imageId);
  const nextEntries = getNextJournalEntries(entry.slug, 2);

  return (
    <article className={styles.page}>
      <Container>
        <header className={styles.articleHeader}>
          <span className="t-label" style={{ color: 'var(--color-lichen)' }}>
            {entry.category} · {entry.readTime}
          </span>
          <h1 className="t-h2">{entry.title}</h1>
          <p className={styles.articleStandfirst}>{entry.standfirst}</p>
          <div className={styles.byline}>
            <span>
              {entry.author}, {entry.authorRole}
            </span>
            <span>{entry.date}</span>
          </div>
        </header>
      </Container>

      <div className={styles.articleHero}>
        <Image
          src={leadImg.src}
          alt={leadImg.alt}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: '50% 62%' }}
        />
      </div>

      <Container>
        <div className={styles.articleBody}>
          {entry.blocks.map((block, idx) => {
            if (block.type === 'paragraph') {
              return (
                <p key={idx} className={`${styles.proseBlock} t-article`}>
                  {block.text}
                </p>
              );
            }
            if (block.type === 'pullQuote') {
              return (
                <blockquote key={idx} className={`${styles.pullBlock} t-pull-quote`}>
                  {block.text}
                </blockquote>
              );
            }
            if (block.type === 'sunPath') {
              return (
                <div key={idx} className={styles.proseBlock}>
                  <SunPathSVG caption={block.caption} />
                </div>
              );
            }
            const figImg = getImageById(block.imageId);
            return (
              <figure key={idx} className={styles.wideFigure}>
                <div className={styles.wideFigureImg}>
                  <Image
                    src={figImg.src}
                    alt={figImg.alt}
                    fill
                    sizes="(min-width:1280px) 1120px, 100vw"
                    style={{ objectFit: 'cover', objectPosition: '50% 50%' }}
                  />
                </div>
                <figcaption className="t-caption" style={{ color: 'var(--color-lichen)' }}>
                  {block.caption}
                </figcaption>
              </figure>
            );
          })}
        </div>

        <section className={styles.readNext}>
          <span className={`t-label ${styles.readNextLabel}`} style={{ color: 'var(--color-lichen)' }}>
            Read next
          </span>
          <div className={styles.readNextCards}>
            {nextEntries.map((item) => {
              const img = getImageById(item.imageId);
              return (
                <Link key={item.slug} href={`/journal/${item.slug}`} className={styles.card}>
                  <div className={`${styles.cardImg} ${styles.r32}`}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="420px"
                      style={{ objectFit: 'cover', objectPosition: img.objectPosition }}
                    />
                  </div>
                  <span className="t-label" style={{ color: 'var(--color-lichen)' }}>
                    {item.category}
                  </span>
                  <h2 className={styles.cardTitle} style={{ fontSize: 28, lineHeight: '34px' }}>
                    {item.title}
                  </h2>
                </Link>
              );
            })}
          </div>
        </section>
      </Container>
    </article>
  );
}
