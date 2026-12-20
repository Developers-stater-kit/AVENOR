import React from 'react';
import { PageHead } from './PageHead';
import { TLink } from '@/components/motion/Transition';
import styles from './TextPage.module.css';

interface TextPageProps {
  label: string;
  title: string;
  standfirst: string;
  paragraphs?: string[];
  related?: Array<{ href: string; label: string }>;
}

/** Long-form legal and policy text: a quiet measure, generous leading, nothing decorative. */
export function TextPage({ label, title, standfirst, paragraphs = [], related = [] }: TextPageProps) {
  return (
    <article className={styles.page}>
      <PageHead eyebrow={label} lines={[title]} size="h2" intro={<p>{standfirst}</p>} />
      <div className={`wrap ${styles.body} surface-ivory`} data-surface="light">
        <div className={styles.text}>
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {related.length > 0 ? (
          <nav className={styles.related} aria-label="Related pages">
            <p className="t-meta muted">Also</p>
            <ul>
              {related.map((r) => (
                <li key={r.href}>
                  <TLink href={r.href} className="u-link">
                    {r.label}
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </article>
  );
}
