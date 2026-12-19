'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_CONTENT } from '@/utils/data-content';
import { Wordmark, WordmarkPlain } from '@/components/ui/Logo';
import { Icon } from '@/components/ui/Icon';
import styles from './Header.module.css';

const MenuOverlay = dynamic(() => import('./MenuOverlay').then((mod) => mod.MenuOverlay), {
  ssr: false,
});

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [inEnquire, setInEnquire] = useState(false);
  const lastScrollY = useRef(0);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 120);

      if (y <= 120) {
        setHidden(false);
      } else if (y > lastScrollY.current + 4) {
        setHidden(true);
      } else if (y < lastScrollY.current - 8) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const target = document.getElementById('enquire');
    if (!target) {
      setInEnquire(false);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => setInEnquire(Boolean(entry?.isIntersecting)),
      { threshold: 0.1 },
    );
    obs.observe(target);
    return () => obs.disconnect();
  }, [pathname]);

  const overHero = isHome && !scrolled && !menuOpen;
  const enquireHref = isHome ? '#enquire' : '/contact';

  return (
    <>
      <header
        className={`${styles.header} ${overHero ? styles.overHero : ''} ${hidden && !menuOpen ? styles.hidden : ''}`.trim()}
      >
        <div className={styles.inner}>
          <Link href="/" className={styles.brandLink} aria-label="AVENOR home">
            <Wordmark
              height={24}
              color="var(--color-carbon)"
              className={styles.wordmarkDesktop}
            />
            <WordmarkPlain
              height={14}
              color="var(--color-carbon)"
              className={styles.wordmarkMobile}
            />
          </Link>

          <nav className={styles.nav} aria-label="Main">
            {SITE_CONTENT.navigation.map((item) => {
              const isCurrent =
                item.href !== '/' &&
                !item.href.startsWith('/#') &&
                pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`${styles.navLink} ${isCurrent ? styles.navLinkCurrent : ''}`.trim()}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <Link
              href={enquireHref}
              className={`${styles.enquireBtn} ${inEnquire ? styles.enquireHidden : ''}`.trim()}
            >
              Enquire
            </Link>
            <button
              ref={menuBtnRef}
              type="button"
              className={styles.menuBtn}
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
              onClick={() => setMenuOpen(true)}
            >
              <Icon name="menu" size={22} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <MenuOverlay
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          returnFocusRef={menuBtnRef}
        />
      ) : null}
    </>
  );
}
