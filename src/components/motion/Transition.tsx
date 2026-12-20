'use client';

import React, {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { animate } from 'motion/react';
import { useStage } from './Stage';
import { useAppReducedMotion } from './MotionProvider';
import { Monogram } from '@/components/ui/Logo';
import { DEVELOPMENTS } from '@/utils/data-content';
import styles from './Transition.module.css';

/**
 * Route transitions.
 *
 *   curtain — a charcoal plane rises over the page carrying the monogram and
 *             the destination's name, the route swaps underneath, and the plane
 *             continues upward off the new page.
 *   expand  — a project image grows from its card to fill the viewport, the
 *             detail page mounts beneath, and the image dissolves into its hero.
 *
 * Only plain left-clicks on internal links to a different pathname are
 * intercepted. Browser back/forward, modified clicks and hash links behave
 * natively.
 */

interface ExpandImage {
  src: string;
  objectPosition: string;
  rect: DOMRect;
}

interface NavigateOptions {
  image?: ExpandImage;
}

interface TransitionApi {
  navigate: (href: string, opts?: NavigateOptions) => void;
}

const TransitionContext = createContext<TransitionApi>({ navigate: () => {} });

const CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];
const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function labelFor(pathname: string): string {
  if (pathname === '/') return 'AVENOR';
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'developments' && parts[1]) {
    const dev = DEVELOPMENTS.find((d) => d.slug === parts[1]);
    return dev ? dev.name : 'Developments';
  }
  const map: Record<string, string> = {
    developments: 'Developments',
    journal: 'Journal',
    about: 'About AVENOR',
    contact: 'Private consultation',
    privacy: 'Privacy',
    terms: 'Terms',
    disclaimer: 'Disclaimer',
  };
  return map[parts[0] ?? ''] ?? 'AVENOR';
}

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useAppReducedMotion();
  const { transition, setTransition } = useStage();

  const [mode, setMode] = useState<null | 'curtain' | 'expand'>(null);
  const [label, setLabel] = useState('');
  const [image, setImage] = useState<ExpandImage | null>(null);

  const curtainRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const expandRef = useRef<HTMLDivElement>(null);
  const fromPath = useRef<string | null>(null);
  const busy = useRef(false);

  const navigate = useCallback(
    (href: string, opts?: NavigateOptions) => {
      if (busy.current) return;
      const url = new URL(href, window.location.href);
      if (reduced) {
        router.push(href);
        return;
      }
      busy.current = true;
      fromPath.current = window.location.pathname;
      setLabel(labelFor(url.pathname));
      setImage(opts?.image ?? null);
      setMode(opts?.image ? 'expand' : 'curtain');
      setTransition('covering');
      router.prefetch(href);

      // Wait one frame for the overlay to mount, then animate it in.
      requestAnimationFrame(() => {
        const done = () => {
          setTransition('covered');
          router.push(href);
        };

        if (opts?.image && expandRef.current) {
          const el = expandRef.current;
          const r = opts.image.rect;
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          animate(0, 1, {
            duration: 0.95,
            ease: CURTAIN,
            onUpdate: (v) => {
              el.style.top = `${r.top * (1 - v)}px`;
              el.style.left = `${r.left * (1 - v)}px`;
              el.style.width = `${r.width + (vw - r.width) * v}px`;
              el.style.height = `${r.height + (vh - r.height) * v}px`;
            },
          }).then(done);
          return;
        }

        const c = curtainRef.current;
        const inner = innerRef.current;
        if (!c || !inner) {
          done();
          return;
        }
        animate(100, 0, {
          duration: 0.72,
          ease: CURTAIN,
          onUpdate: (v) => {
            c.style.clipPath = `inset(${v}% 0 0 0)`;
          },
        }).then(done);
        animate(0, 1, {
          duration: 0.6,
          delay: 0.28,
          ease: SETTLE,
          onUpdate: (v) => {
            inner.style.opacity = String(v);
            inner.style.transform = `translateY(${(1 - v) * 24}px)`;
          },
        });
      });
    },
    [reduced, router, setTransition],
  );

  // When the new route has mounted, lift the overlay off it.
  useEffect(() => {
    if (transition !== 'covered') return;
    if (pathname === fromPath.current) {
      // Route hasn't swapped yet; give it time, then reveal regardless.
      const t = window.setTimeout(() => {
        fromPath.current = pathname;
        setTransition('revealing');
      }, 4000);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setTransition('revealing'), 120);
    return () => window.clearTimeout(t);
  }, [pathname, transition, setTransition]);

  useEffect(() => {
    if (transition !== 'revealing' || !mode) return;
    const finish = () => {
      setMode(null);
      setImage(null);
      busy.current = false;
      setTransition('idle');
    };

    if (mode === 'expand' && expandRef.current) {
      const el = expandRef.current;
      animate(1, 0, {
        duration: 0.7,
        ease: SETTLE,
        onUpdate: (v) => {
          el.style.opacity = String(v);
        },
      }).then(finish);
      return;
    }

    const c = curtainRef.current;
    const inner = innerRef.current;
    if (!c) {
      finish();
      return;
    }
    if (inner) {
      animate(1, 0, {
        duration: 0.3,
        ease: SETTLE,
        onUpdate: (v) => {
          inner.style.opacity = String(v);
          inner.style.transform = `translateY(${(v - 1) * 24}px)`;
        },
      });
    }
    animate(0, 100, {
      duration: 0.8,
      delay: 0.1,
      ease: CURTAIN,
      onUpdate: (v) => {
        c.style.clipPath = `inset(0 0 ${v}% 0)`;
      },
    }).then(finish);
  }, [transition, mode, setTransition]);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}

      {mode === 'curtain' ? (
        <div
          ref={curtainRef}
          className={`${styles.curtain} surface-ink`}
          style={{ clipPath: 'inset(100% 0 0 0)' }}
          aria-hidden="true"
        >
          <div ref={innerRef} className={styles.inner} style={{ opacity: 0 }}>
            <Monogram height={34} color="var(--bronze-300)" strokeWidth={9} />
            <span className={styles.label}>{label}</span>
          </div>
        </div>
      ) : null}

      {mode === 'expand' && image ? (
        <div
          ref={expandRef}
          className={styles.expand}
          style={{
            top: image.rect.top,
            left: image.rect.left,
            width: image.rect.width,
            height: image.rect.height,
          }}
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} alt="" style={{ objectPosition: image.objectPosition }} />
        </div>
      ) : null}

      <div className={styles.live} role="status" aria-live="polite">
        {mode ? `Loading ${label}` : ''}
      </div>
    </TransitionContext.Provider>
  );
}

export function useTransitionNav(): TransitionApi {
  return useContext(TransitionContext);
}

type TLinkProps = React.ComponentProps<typeof Link> & {
  /** Expand this element's image into the destination hero. */
  expandFrom?: () => HTMLImageElement | null;
};

/** next/link with AVENOR route transitions. */
export const TLink = forwardRef<HTMLAnchorElement, TLinkProps>(function TLink(
  { href, onClick, expandFrom, ...rest },
  ref,
) {
  const { navigate } = useTransitionNav();
  const pathname = usePathname();

  return (
    <Link
      ref={ref}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const target = (e.currentTarget as HTMLAnchorElement).getAttribute('target');
        if (target && target !== '_self') return;
        const raw = typeof href === 'string' ? href : (href.pathname ?? '/');
        const url = new URL(raw, window.location.href);
        if (url.origin !== window.location.origin) return;
        if (url.pathname === pathname) return;
        e.preventDefault();

        const img = expandFrom?.();
        if (img) {
          const rect = img.getBoundingClientRect();
          navigate(url.pathname + url.search + url.hash, {
            image: {
              src: img.currentSrc || img.src,
              objectPosition: img.style.objectPosition || '50% 50%',
              rect,
            },
          });
          return;
        }
        navigate(url.pathname + url.search + url.hash);
      }}
      {...rest}
    />
  );
});
