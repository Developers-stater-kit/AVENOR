'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { m, AnimatePresence } from 'motion/react';
import { SITE_CONTENT, getImageById } from '@/utils/data-content';
import { Wordmark, WordmarkPlain } from '@/components/ui/Logo';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import styles from './MenuOverlay.module.css';

const DRAFT: [number, number, number, number] = [0.65, 0, 0.35, 1];
const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  returnFocusRef?: React.RefObject<HTMLButtonElement | null>;
}

/**
 * Full-screen Carbon navigation overlay (desktop clip drop, mobile bottom sheet).
 * Lazily mounted only when opened so initial page JS stays light.
 */
export function MenuOverlay({ open, onClose, returnFocusRef }: MenuOverlayProps) {
  const reduced = useAppReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (!open) return;

    const focusTarget = returnFocusRef?.current;
    document.body.classList.add('scroll-locked');
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.classList.remove('scroll-locked');
      window.removeEventListener('keydown', handleKey);
      focusTarget?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  const activeNav = SITE_CONTENT.navigation[activeIndex] ?? SITE_CONTENT.navigation[0]!;
  const previewImg = getImageById(activeNav.previewImageId);

  const initialAnim = reduced
    ? { opacity: 0 }
    : isMobile
      ? { y: '100%' }
      : { clipPath: 'inset(0 0 100% 0)' };
  const animateAnim = reduced
    ? { opacity: 1 }
    : isMobile
      ? { y: '0%' }
      : { clipPath: 'inset(0 0 0% 0)' };
  const exitAnim = reduced
    ? { opacity: 0 }
    : isMobile
      ? { y: '100%' }
      : { clipPath: 'inset(0 0 100% 0)' };

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          ref={dialogRef}
          className={`${styles.overlay} surface-dark`}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={initialAnim}
          animate={animateAnim}
          exit={exitAnim}
          transition={{
            duration: reduced ? 0.16 : isMobile ? 0.42 : 0.64,
            ease: isMobile ? SETTLE : DRAFT,
          }}
        >
          <div className={styles.topRow}>
            <Link href="/" onClick={onClose} aria-label="AVENOR Home">
              {isMobile ? (
                <WordmarkPlain height={14} color="var(--color-porcelain)" />
              ) : (
                <Wordmark height={24} color="var(--color-porcelain)" />
              )}
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close menu"
            >
              <span>Close</span>
              <Icon name="close" size={20} />
            </button>
          </div>

          <div className={styles.body}>
            <nav className={styles.list} aria-label="Menu">
              {SITE_CONTENT.navigation.map((item, idx) => (
                <m.div
                  key={item.href}
                  initial={reduced ? false : { y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: reduced ? 0 : 0.45,
                    delay: reduced ? 0 : 0.18 + idx * 0.06,
                    ease: SETTLE,
                  }}
                >
                  <Link
                    href={item.href}
                    className={`${styles.itemLink} ${activeIndex === idx ? styles.itemActive : ''}`.trim()}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={onClose}
                  >
                    <span className={styles.itemNum}>{item.num}</span>
                    <span className={styles.itemName}>{item.label}</span>
                  </Link>
                </m.div>
              ))}
              <div className={styles.mobileCta}>
                <Button href="/contact" variant="primary" surface="dark" fullWidth onClick={onClose}>
                  Arrange a private visit
                </Button>
              </div>
            </nav>

            <div className={styles.preview}>
              <div className={styles.previewFrame}>
                <AnimatePresence mode="wait">
                  <m.div
                    key={previewImg.id}
                    initial={reduced ? { opacity: 0 } : { clipPath: 'inset(50% 0 50% 0)' }}
                    animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0% 0 0% 0)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduced ? 0.16 : 0.48, ease: SETTLE }}
                    style={{ position: 'absolute', inset: 0 }}
                  >
                    <Image
                      src={previewImg.src}
                      alt={previewImg.alt}
                      fill
                      sizes="411px"
                      style={{ objectFit: 'cover', objectPosition: previewImg.objectPosition }}
                    />
                  </m.div>
                </AnimatePresence>
              </div>
              <p className={styles.previewCaption}>{activeNav.previewCaption}</p>
            </div>
          </div>

          <div className={styles.footerRow}>
            <div className={styles.contacts}>
              <span>{SITE_CONTENT.brand.phone}</span>
              <span>{SITE_CONTENT.brand.email}</span>
              {SITE_CONTENT.social.map((s) => (
                <a key={s.label} href={s.href}>
                  {s.label}
                </a>
              ))}
            </div>
            <div className={styles.desktopCta}>
              <Button href="/contact" variant="primary" surface="dark" onClick={onClose}>
                Arrange a private visit
              </Button>
            </div>
          </div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
