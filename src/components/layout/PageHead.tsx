import React from 'react';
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

const delay = (s: number) => ({ ['--d' as string]: `${s}s` }) as React.CSSProperties;

/**
 * Opening block for inner pages: eyebrow, masked display lines, a measured intro.
 * A server component: the entrance is CSS (`.enter-*` in globals.css), so the heading
 * and intro paint with the first frames instead of waiting for hydration.
 */
export function PageHead({ eyebrow, lines, intro, aside, size = 'page', surface = 'ivory', children }: PageHeadProps) {
  const dark = surface === 'charcoal';
  return (
    <header className={`${styles.head} surface-${surface}`} data-surface={dark ? 'dark' : 'light'}>
      <div className={`wrap ${styles.grid}`}>
        <div className={`${styles.eyebrow} enter-fade`} style={delay(0)}>
          <span className="t-meta">{eyebrow}</span>
        </div>
        <h1 className={`${size === 'page' ? 't-page' : 't-h2'} ${styles.title}`}>
          {lines.map((line, i) => (
            <span key={i} className={`line-mask ${styles.line}`}>
              <span className="enter-line" style={delay(0.05 + i * 0.09)}>
                {renderLine(line)}
              </span>
            </span>
          ))}
        </h1>
        {intro || aside ? (
          <div className={`${styles.side} enter-fade`} style={delay(0.35)}>
            {intro ? <div className={`t-lead ${styles.intro}`}>{intro}</div> : null}
            {aside}
          </div>
        ) : null}
        {children}
      </div>
    </header>
  );
}
