'use client';

import React from 'react';
import Link from 'next/link';
import { Icon } from './Icon';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'text';
export type ButtonSurface = 'light' | 'dark';
export type ButtonState = 'idle' | 'loading' | 'success' | 'error';

interface BaseProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  surface?: ButtonSurface;
  showArrow?: boolean;
  fullWidth?: boolean;
  className?: string;
  state?: ButtonState;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

interface ActionButtonProps extends BaseProps {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  ariaLabel?: string;
}

export function Button(props: LinkButtonProps | ActionButtonProps) {
  const {
    children,
    variant = 'primary',
    surface = 'light',
    showArrow = true,
    fullWidth = false,
    className = '',
    state = 'idle',
  } = props;

  const variantClass =
    variant === 'text'
      ? `${styles.textBtn} ${surface === 'dark' ? styles.textDark : styles.textLight}`
      : `${styles.button} ${
          variant === 'primary'
            ? surface === 'dark'
              ? styles.primaryDark
              : styles.primaryLight
            : surface === 'dark'
              ? styles.secondaryDark
              : styles.secondaryLight
        }`;

  const stateClass =
    state === 'success'
      ? surface === 'dark'
        ? styles.stateSuccessDark
        : styles.stateSuccessLight
      : state === 'error'
        ? surface === 'dark'
          ? styles.stateErrorDark
          : styles.stateErrorLight
        : '';

  const classes = `${variantClass} ${stateClass} ${fullWidth ? styles.fullWidth : ''} ${className}`.trim();

  const content =
    state === 'loading' ? (
      <>
        <span>Sending</span>
        <span className={styles.dashes} aria-hidden="true">
          <span className={styles.dash} />
          <span className={styles.dash} />
          <span className={styles.dash} />
        </span>
      </>
    ) : state === 'success' ? (
      <>
        <span>Request sent</span>
        <Icon name="check" size={16} />
      </>
    ) : state === 'error' ? (
      <>
        <span>Try again</span>
        <Icon name="alert" size={16} />
      </>
    ) : (
      <>
        <span>{children}</span>
        {showArrow ? (
          <Icon name="arrow" size={variant === 'text' ? 14 : 16} className={styles.arrow} />
        ) : null}
      </>
    );

  if (typeof props.href === 'string') {
    return (
      <Link href={props.href} className={classes} onClick={props.onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      disabled={props.disabled || state === 'loading'}
      className={classes}
      onClick={props.onClick}
      aria-label={props.ariaLabel}
    >
      {content}
    </button>
  );
}

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function TextLink({ href, children, className = '' }: TextLinkProps) {
  return (
    <Link href={href} className={`${styles.inlineLink} ${className}`.trim()}>
      {children}
    </Link>
  );
}
