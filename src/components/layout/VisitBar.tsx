'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';
import styles from './VisitBar.module.css';

/**
 * Sticky mobile bottom bar shown after the hero until `#enquire`.
 */
export function VisitBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const enquire = document.getElementById('enquire');
      const activeTag = document.activeElement?.tagName;
      const inputFocused =
        activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';
      const locked = document.body.classList.contains('scroll-locked');

      let beforeEnquire = true;
      if (enquire) {
        beforeEnquire = enquire.getBoundingClientRect().top > window.innerHeight * 0.8;
      }
      setVisible(y > 680 && beforeEnquire && !inputFocused && !locked && pathname !== '/contact');
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('focusin', update);
    window.addEventListener('focusout', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('focusin', update);
      window.removeEventListener('focusout', update);
    };
  }, [pathname]);

  const href = pathname === '/' ? '#enquire' : '/contact';

  return (
    <Link
      href={href}
      className={`${styles.bar} ${visible ? '' : styles.hidden}`.trim()}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <span>Arrange a private visit</span>
      <Icon name="arrow" size={18} />
    </Link>
  );
}
