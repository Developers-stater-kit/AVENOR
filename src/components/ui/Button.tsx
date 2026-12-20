'use client';

import React from 'react';
import { TLink } from '@/components/motion/Transition';
import styles from './Button.module.css';

export type ButtonVariant = 'solid' | 'outline' | 'text';
export type ButtonState = 'idle' | 'loading' | 'success' | 'error';

interface BaseProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  arrow?: boolean;
  full?: boolean;
  className?: string;
  state?: ButtonState;
  cursor?: string;
}

interface LinkProps extends BaseProps {
  href: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  external?: boolean;
}

interface ActionProps extends BaseProps {
  href?: undefined;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  ariaLabel?: string;
}

/**
 * AVENOR button. Surfaces flip automatically via the section's --fg/--bg.
 *   solid   — the primary action: fill sweeps to bronze on hover.
 *   outline — secondary: hairline frame, fill rises from the base.
 *   text    — tertiary: drawn underline + extending arrow.
 */
export function Button(props: LinkProps | ActionProps) {
  const { children, variant = 'solid', arrow = true, full = false, className = '', state = 'idle', cursor } = props;

  const cls = [styles.btn, styles[variant], full ? styles.full : '', state !== 'idle' ? styles[state] : '', className]
    .filter(Boolean)
    .join(' ');

  const label =
    state === 'loading' ? 'Sending' : state === 'success' ? 'Request sent' : state === 'error' ? 'Check the form' : children;

  const inner = (
    <>
      {variant !== 'text' ? <span className={styles.fill} aria-hidden="true" /> : null}
      <span className={styles.label}>{label}</span>
      {state === 'loading' ? (
        <span className={styles.dots} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      ) : arrow ? (
        <span className={styles.arrow} aria-hidden="true" />
      ) : null}
    </>
  );

  if (typeof props.href === 'string') {
    if (props.external || props.href.startsWith('tel:') || props.href.startsWith('mailto:') || props.href.startsWith('#')) {
      return (
        <a href={props.href} className={cls} onClick={props.onClick} data-cursor={cursor}>
          {inner}
        </a>
      );
    }
    return (
      <TLink href={props.href} className={cls} onClick={props.onClick} data-cursor={cursor}>
        {inner}
      </TLink>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      className={cls}
      disabled={props.disabled || state === 'loading'}
      onClick={props.onClick}
      aria-label={props.ariaLabel}
      aria-busy={state === 'loading' || undefined}
      data-cursor={cursor}
    >
      {inner}
    </button>
  );
}
