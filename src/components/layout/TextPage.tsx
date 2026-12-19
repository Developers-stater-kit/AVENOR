import React from 'react';
import { Container } from './Container';
import { Button } from '@/components/ui/Button';
import styles from '@/components/journal/Journal.module.css';

interface TextPageProps {
  label: string;
  title: string;
  standfirst: string;
  paragraphs?: string[];
  ctaHref?: string;
  ctaLabel?: string;
}

export function TextPage({
  label,
  title,
  standfirst,
  paragraphs = [],
  ctaHref = '/',
  ctaLabel = 'Return to home',
}: TextPageProps) {
  return (
    <article className={styles.page}>
      <Container>
        <header className={styles.articleHeader}>
          <span className="t-label" style={{ color: 'var(--color-lichen)' }}>
            {label}
          </span>
          <h1 className="t-h2">{title}</h1>
          <p className={styles.articleStandfirst}>{standfirst}</p>
        </header>

        <div className={styles.articleBody} style={{ paddingTop: 0 }}>
          {paragraphs.map((p) => (
            <p key={p} className={`${styles.proseBlock} t-article`}>
              {p}
            </p>
          ))}
          <div className={styles.proseBlock}>
            <Button href={ctaHref} variant="text">
              {ctaLabel}
            </Button>
          </div>
        </div>
      </Container>
    </article>
  );
}
