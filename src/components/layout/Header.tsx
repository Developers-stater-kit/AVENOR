'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { SITE_CONTENT } from '@/utils/data-content';
import { TLink } from '@/components/motion/Transition';
import { Wordmark } from '@/components/ui/Logo';
import styles from './Header.module.css';

const MenuOverlay = dynamic(() => import('./MenuOverlay').then((mod) => mod.MenuOverlay), {
  ssr: false,
});

type Tone = 'dark' | 'light';

/** Which surface sits directly under the header? */
function sampleTone(headerEl: HTMLElement | null): Tone {
  const y = (headerEl?.offsetHeight ?? 80) / 2;
  const stack = document.elementsFromPoint(Math.min(40, window.innerWidth / 2), y);
  for (const el of stack) {
    if (headerEl && headerEl.contains(el)) continue;
    const surf = (el as HTMLElement).closest<HTMLElement>('[data-surface]');
    if (surf) return surf.dataset.surface === 'dark' ? 'dark' : 'light';
  }
  return 'light';
}

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tone, setTone] = useState<Tone>('dark');
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  const update = useCallback(() => {
    ticking.current = false;
    const y = window.scrollY;
    setScrolled(y > 24);
    if (y < 160) setHidden(false);
    else if (y > lastY.current + 6) setHidden(true);
    else if (y < lastY.current - 6) setHidden(false);
    lastY.current = y;
    setTone(sampleTone(headerRef.current));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [update]);

  // Re-sample after route swaps (the transition curtain lifts later).
  useEffect(() => {
    setHidden(false);
    const ts = [60, 400, 1200].map((ms) => window.setTimeout(update, ms));
    return () => ts.forEach((t) => window.clearTimeout(t));
  }, [pathname, update]);

  // Lets sticky page furniture (filter bars) sit under the header only while it is shown.
  useEffect(() => {
    document.documentElement.dataset.header = hidden && !menuOpen ? 'hidden' : 'shown';
  }, [hidden, menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const isCurrent = (href: string) =>
    !href.startsWith('/#') && href !== '/' && pathname.startsWith(href);

  const headerClass = [
    styles.header,
    tone === 'dark' ? styles.onDark : styles.onLight,
    scrolled ? styles.scrolled : '',
    hidden && !menuOpen ? styles.hidden : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header ref={headerRef} className={headerClass} data-intro-hide>
        <div className={styles.inner}>
          <TLink href="/" className={styles.brand} aria-label="AVENOR — home">
            <Wordmark height={20} color="currentColor" className={styles.wordmark} />
          </TLink>

          <nav className={styles.nav} aria-label="Primary">
            {SITE_CONTENT.navigation
              .filter((n) => n.href !== '/contact')
              .map((item) => {
                const current = isCurrent(item.href);
                return (
                  <TLink
                    key={item.href}
                    href={item.href}
                    className={`${styles.navLink} ${current ? styles.current : ''}`.trim()}
                    aria-current={current ? 'page' : undefined}
                  >
                    <span className={styles.navText} data-text={item.label}>
                      {item.label}
                    </span>
                  </TLink>
                );
              })}
          </nav>

          <div className={styles.actions}>
            <TLink href="/contact" className={styles.cta}>
              <span className={styles.ctaFill} aria-hidden="true" />
              <span className={styles.ctaText}>Private consultation</span>
            </TLink>
            <button
              ref={menuBtnRef}
              type="button"
              className={styles.menuBtn}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className={styles.menuLabel}>Menu</span>
              <span className={styles.menuIcon} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={closeMenu} returnFocusRef={menuBtnRef} />
    </>
  );
}
