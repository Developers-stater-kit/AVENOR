import React from 'react';
import { Fade, Lines } from '@/components/motion/Reveal';
import styles from './PageHead.module.css';

interface PageHeadProps {
  eyebrow: string;
  /** Explicit lines; wrap a word in *asterisks* to set it in italic. */
  lines: string[];
  intro?: React.ReactNode;
  aside?: React.ReactNode;
  size?: 'page' | 'h2';
  surface?: 'ivory' | 'stone' | 'charcoal';
  children?: React.ReactNode;
}

function renderLine(line: string) {
  const parts = line.split(/(\*[^*]+\*)/g).filter(Boolean);
  return parts.map((p, i) =>
    p.startsWith('*') ? (
      <em key={i} className="t-italic">
        {p.slice(1, -1)}
      </em>
    ) : (
      <React.Fragment key={i}>{p}</React.Fragment>
    ),
  );
}

/** Opening block for inner pages: eyebrow, masked display lines, a measured intro. */
export function PageHead({ eyebrow, lines, intro, aside, size = 'page', surface = 'ivory', children }: PageHeadProps) {
  const dark = surface === 'charcoal';
  return (
    <header className={`${styles.head} surface-${surface}`} data-surface={dark ? 'dark' : 'light'}>
      <div className={`wrap ${styles.grid}`}>
        <Fade trigger="stage" className={styles.eyebrow}>
          <span className="t-meta">{eyebrow}</span>
        </Fade>
        <Lines
          as="h1"
          trigger="stage"
          delay={0.05}
          duration={1.25}
          className={`${size === 'page' ? 't-page' : 't-h2'} ${styles.title}`}
          lines={lines.map(renderLine)}
          lineClassName={styles.line}
        />
        {intro || aside ? (
          <Fade trigger="stage" delay={0.35} className={styles.side}>
            {intro ? <div className={`t-lead ${styles.intro}`}>{intro}</div> : null}
            {aside}
          </Fade>
        ) : null}
        {children}
      </div>
    </header>
  );
}
