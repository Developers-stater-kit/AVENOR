import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JOURNAL_ENTRIES, getImageById, getJournalBySlug } from '@/utils/data-content';
import { Lines } from '@/components/motion/Reveal';
import { TLink } from '@/components/motion/Transition';
import { Media } from '@/components/ui/Media';
import { SunPathSVG } from '@/components/journal/SunPathSVG';
import { ArticleBody, RelatedEntry } from '@/components/journal/ArticleParts';
import styles from '@/components/journal/Journal.module.css';

export function generateStaticParams() {
  return JOURNAL_ENTRIES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalBySlug(slug);
  if (!entry) return { title: 'Journal — AVENOR' };
  return { title: `${entry.title} — AVENOR Journal`, description: entry.deck };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getJournalBySlug(slug);
  if (!entry) notFound();

  const lead = getImageById(entry.imageId);
  // Related: same subject first, then the most recent of the rest.
  const related = [
    ...JOURNAL_ENTRIES.filter((e) => e.slug !== entry.slug && e.category === entry.category),
    ...JOURNAL_ENTRIES.filter((e) => e.slug !== entry.slug && e.category !== entry.category),
  ].slice(0, 3);

  return (
    <article className={`${styles.article} surface-ivory`} data-surface="light">
      <header className={`wrap ${styles.articleHead}`}>
        <div className={`${styles.articleMeta} enter-fade`}>
          <TLink href="/journal" className="u-link">
            Journal
          </TLink>
          <span aria-hidden="true">/</span>
          <span>{entry.category}</span>
          <span className="t-mono muted">{entry.readTime}</span>
        </div>
        <h1 className={`t-detail ${styles.articleTitle}`}>
          <span className="line-mask">
            <span className="enter-line" style={{ ['--d' as string]: '0.05s' }}>
              {entry.title}
            </span>
          </span>
        </h1>
        <div className={`${styles.articleIntro} enter-fade`} style={{ ['--d' as string]: '0.3s' }}>
          <p className="t-lead">{entry.standfirst}</p>
          <p className={`t-mono muted ${styles.byline}`}>
            {entry.author}, {entry.authorRole} · {entry.date}
          </p>
        </div>
      </header>

      <figure className={styles.articleHero}>
        <Media image={lead} sizes="100vw" className={styles.articleHeroImg} reveal="center" parallax={10} priority />
        <figcaption className="wrap t-mono muted">{lead.caption} · Concept visualisation</figcaption>
      </figure>

      <ArticleBody className={`wrap ${styles.prose}`}>
        {entry.blocks.map((b, i) => {
          if (b.type === 'paragraph') {
            return (
              <p key={i} className={`${styles.para} ${i === 0 && !b.text.startsWith('[') ? styles.paraFirst : ''}`}>
                {b.text}
              </p>
            );
          }
          if (b.type === 'pullQuote') {
            return (
              <blockquote key={i} className={styles.quote}>
                <Lines as="p" className="t-quote" lines={[b.text]} />
              </blockquote>
            );
          }
          if (b.type === 'sunPath') {
            return (
              <div key={i} className={styles.wide}>
                <SunPathSVG caption={b.caption} />
              </div>
            );
          }
          const img = getImageById(b.imageId);
          return (
            <figure key={i} className={styles.wide}>
              <Media image={img} sizes="(min-width: 1024px) 70vw, 100vw" className={styles.wideImg} parallax={8} />
              <figcaption className="t-mono muted">{b.caption}</figcaption>
            </figure>
          );
        })}
        <p className={`t-small muted ${styles.sampleNote}`}>Entries marked [Sample copy] are placeholders for layout and will be replaced with authored text.</p>
      </ArticleBody>

      <section className={styles.related} aria-labelledby="related-title">
        <div className="wrap">
          <div className={styles.relatedHead}>
            <h2 id="related-title" className="t-h3">
              Read next
            </h2>
            <TLink href="/journal" className="u-link">
              All journal entries
            </TLink>
          </div>
          <div className={styles.relatedGrid}>
            {related.map((e) => (
              <RelatedEntry key={e.slug} entry={e} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
