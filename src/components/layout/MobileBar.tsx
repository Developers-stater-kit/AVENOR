'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { SITE_CONTENT } from '@/utils/data-content';
import { TLink } from '@/components/motion/Transition';
import styles from './MobileBar.module.css';

/**
 * Thumb-reach enquiry bar for phones. Appears once the visitor has moved past
 * the first screen; steps aside when an enquiry form or the footer is in view.
 */
export function MobileBar() {
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('[data-hide-mobile-bar], footer'));
    if (targets.length === 0) return;
    const seen = new Set<Element>();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
        setBlocked(seen.size > 0);
      },
      { threshold: 0.05 },
    );
    targets.forEach((t) => obs.observe(t));
    return () => obs.disconnect();
  }, [pathname]);

  if (pathname === '/contact') return null;
  const visible = past && !blocked;

  return (
    <div className={`${styles.bar} ${visible ? styles.visible : ''}`} data-intro-hide aria-hidden={!visible}>
      <a href={`tel:${SITE_CONTENT.brand.phoneShort}`} className={styles.call} tabIndex={visible ? 0 : -1}>
        Call
      </a>
      <TLink href="/contact" className={styles.visit} tabIndex={visible ? 0 : -1}>
        Arrange a private visit
      </TLink>
    </div>
  );
}
