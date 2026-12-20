'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { m, AnimatePresence } from 'motion/react';
import { DEVELOPMENTS, SITE_CONTENT, getImageById } from '@/utils/data-content';
import { TLink } from '@/components/motion/Transition';
import { Wordmark } from '@/components/ui/Logo';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import styles from './MenuOverlay.module.css';

const CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];
const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  returnFocusRef?: React.RefObject<HTMLButtonElement | null>;
}

/**
 * Full-screen navigation.
 * Desktop: editorial index with live project previews.
 * Mobile:  its own composition — stacked index, development strip, thumb-reach actions.
 */
export function MenuOverlay({ open, onClose, returnFocusRef }: MenuOverlayProps) {
  const reduced = useAppReducedMotion();
  const pathname = usePathname();
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { navigation, brand, social } = SITE_CONTENT;

  // Scroll lock, focus management, Escape, focus trap.
  useEffect(() => {
    if (!open) return;
    const returnTo = returnFocusRef?.current;
    document.documentElement.classList.add('is-locked');
    const t = window.setTimeout(() => closeRef.current?.focus(), 80);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const els = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((el) => el.offsetParent !== null);
      const first = els[0];
      const last = els[els.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('is-locked');
      returnTo?.focus({ preventScroll: true });
    };
  }, [open, onClose, returnFocusRef]);

  useEffect(() => {
    if (open) setActive(null);
  }, [open]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // In-page anchors on the home page: close first, then scroll once unlocked.
    if (href.startsWith('/#') && pathname === '/') {
      e.preventDefault();
      onClose();
      window.setTimeout(() => {
        document.getElementById(href.slice(2))?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      }, 120);
      return;
    }
    onClose();
  };

  const preview = getImageById(navigation[active ?? 0]?.previewImageId ?? 'IMG-01-M');
  const previewCaption = navigation[active ?? 0]?.previewCaption ?? '';

  const layer = (delay: number) =>
    reduced
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.2 } }
      : {
          initial: { clipPath: 'inset(0% 0% 100% 0%)' },
          animate: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.9, delay, ease: CURTAIN } },
          exit: { clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.7, delay: 0.12 - delay, ease: CURTAIN } },
        };

  const item = (i: number) => ({
    initial: reduced ? { opacity: 0 } : { y: '110%' },
    animate: reduced
      ? { opacity: 1, transition: { duration: 0.2 } }
      : { y: '0%', transition: { duration: 1, delay: 0.42 + i * 0.06, ease: SETTLE } },
    exit: reduced ? { opacity: 0 } : { y: '-110%', transition: { duration: 0.45, ease: CURTAIN } },
  });

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 14 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8, delay: reduced ? 0 : delay, ease: SETTLE } },
    exit: { opacity: 0, transition: { duration: 0.25 } },
  });

  return (
    <AnimatePresence>
      {open ? (
        <div
          ref={dialogRef}
          id="site-menu"
          className={styles.root}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <m.div className={styles.layerStone} {...layer(0)} />
          <m.div className={`${styles.layer} surface-ink`} {...layer(0.1)}>
            <div className={styles.top}>
              <TLink href="/" onClick={(e) => handleNav(e, '/')} aria-label="AVENOR — home" className={styles.brand}>
                <Wordmark height={20} color="currentColor" />
              </TLink>
              <m.button
                ref={closeRef}
                type="button"
                className={styles.close}
                onClick={onClose}
                {...fade(0.5)}
              >
                <span>Close</span>
                <span className={styles.closeIcon} aria-hidden="true" />
              </m.button>
            </div>

            <div className={styles.body}>
              <nav className={styles.list} aria-label="Menu">
                <m.span className={`t-meta ${styles.listLabel}`} {...fade(0.4)}>
                  Index
                </m.span>
                <ul onMouseLeave={() => setActive(null)}>
                  {navigation.map((nav, i) => {
                    const current =
                      !nav.href.startsWith('/#') && nav.href !== '/' && pathname.startsWith(nav.href);
                    const dim = active !== null && active !== i;
                    return (
                      <li key={nav.href} className={styles.row}>
                        <TLink
                          href={nav.href}
                          className={`${styles.link} ${dim ? styles.dim : ''} ${current ? styles.current : ''}`.trim()}
                          aria-current={current ? 'page' : undefined}
                          onMouseEnter={() => setActive(i)}
                          onFocus={() => setActive(i)}
                          onClick={(e) => handleNav(e, nav.href)}
                        >
                          <span className={styles.num}>{nav.num}</span>
                          <span className="line-mask">
                            <m.span className={styles.label} {...item(i)}>
                              {nav.label}
                            </m.span>
                          </span>
                        </TLink>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Desktop: live preview */}
              <m.figure className={styles.preview} {...fade(0.6)}>
                <div className={styles.previewFrame}>
                  <AnimatePresence initial={false}>
                    <m.div
                      key={preview.id}
                      className={styles.previewImg}
                      initial={reduced ? { opacity: 0 } : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.12 }}
                      animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.3 } }}
                      transition={{ duration: 0.9, ease: CURTAIN }}
                    >
                      <Image
                        src={preview.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 30vw, 1px"
                        style={{ objectFit: 'cover', objectPosition: preview.objectPosition }}
                      />
                    </m.div>
                  </AnimatePresence>
                </div>
                <figcaption className={`t-mono ${styles.previewCaption}`}>{previewCaption}</figcaption>
              </m.figure>

              {/* Mobile: development strip */}
              <m.div className={styles.strip} {...fade(0.7)}>
                <span className={`t-meta ${styles.listLabel}`}>Developments</span>
                <ul className={styles.stripList}>
                  {DEVELOPMENTS.map((d) => {
                    const img = getImageById(d.cardImageId);
                    return (
                      <li key={d.slug}>
                        <TLink href={`/developments/${d.slug}`} className={styles.stripCard} onClick={onClose}>
                          <span className={styles.stripImg}>
                            <Image src={img.src} alt="" fill sizes="120px" style={{ objectFit: 'cover', objectPosition: d.indexObjectPosition }} />
                          </span>
                          <span className={styles.stripName}>{d.name}</span>
                          <span className={styles.stripCity}>{d.city}</span>
                        </TLink>
                      </li>
                    );
                  })}
                </ul>
              </m.div>
            </div>

            <m.div className={styles.foot} {...fade(0.75)}>
              <div className={styles.contact}>
                <span className="t-meta muted">Enquiries</span>
                <a href={`tel:${brand.phoneShort}`} className="u-link">{brand.phone}</a>
                <a href={`mailto:${brand.email}`} className="u-link">{brand.email}</a>
              </div>
              <div className={styles.contact}>
                <span className="t-meta muted">Office</span>
                <span>{brand.officeShort}</span>
                <span className="muted">{brand.hours}</span>
              </div>
              <div className={styles.socials}>
                {social.map((s) => (
                  <a key={s.label} href={s.href} className="u-link">
                    {s.label}
                  </a>
                ))}
              </div>
              <TLink href="/contact" className={styles.cta} onClick={onClose}>
                <span>Arrange a private visit</span>
                <span className={styles.ctaArrow} aria-hidden="true" />
              </TLink>
            </m.div>
          </m.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
