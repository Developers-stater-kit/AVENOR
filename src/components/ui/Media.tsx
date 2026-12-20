'use client';

import React, { forwardRef, useRef } from 'react';
import Image from 'next/image';
import { m, useInView, useScroll, useTransform } from 'motion/react';
import { getImageById, type ImageAsset } from '@/utils/data-content';
import { useStageReady } from '@/components/motion/Stage';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import styles from './Media.module.css';

const CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];
const SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type RevealKind = 'up' | 'down' | 'left' | 'center' | 'none';

const CLIP_FROM: Record<Exclude<RevealKind, 'none'>, string> = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  center: 'inset(18% 22% 18% 22%)',
};

interface MediaProps {
  /** Image registry id, or a resolved asset. */
  image: string | ImageAsset;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** How the frame is unmasked when it enters view. */
  reveal?: RevealKind;
  /** Inner parallax travel in percent of frame height (0 disables). */
  parallax?: number;
  objectPosition?: string;
  alt?: string;
  /** Context cursor label for this frame. */
  cursor?: string;
  delay?: number;
  imgRef?: React.Ref<HTMLImageElement>;
  quality?: number;
}

/**
 * Architectural image frame: masked reveal + inner parallax.
 * The frame owns its aspect ratio through CSS; the image always covers it.
 */
export const Media = forwardRef<HTMLDivElement, MediaProps>(function Media(
  {
    image,
    sizes,
    className,
    priority = false,
    reveal = 'up',
    parallax = 0,
    objectPosition,
    alt,
    cursor,
    delay = 0,
    imgRef,
    quality = 80,
  },
  forwardedRef,
) {
  const asset = typeof image === 'string' ? getImageById(image) : image;
  const localRef = useRef<HTMLDivElement>(null);
  const reduced = useAppReducedMotion();
  const ready = useStageReady();
  const inView = useInView(localRef, { once: true, amount: 0.15 });
  const shown = inView && ready;

  const { scrollYProgress } = useScroll({ target: localRef, offset: ['start end', 'end start'] });
  const travel = reduced ? 0 : parallax;
  const y = useTransform(scrollYProgress, [0, 1], [`${-travel}%`, `${travel}%`]);

  const setRefs = (el: HTMLDivElement | null) => {
    localRef.current = el;
    if (typeof forwardedRef === 'function') forwardedRef(el);
    else if (forwardedRef) forwardedRef.current = el;
  };

  const doReveal = reveal !== 'none' && !reduced;

  // The observed frame is never clipped itself: Chrome's IntersectionObserver
  // honours a target's own clip-path, so a fully masked target never "enters".
  return (
    <div ref={setRefs} className={`${styles.frame} ${className ?? ''}`.trim()} data-cursor={cursor}>
      <m.div
        className={styles.mask}
        initial={doReveal ? { clipPath: CLIP_FROM[reveal as Exclude<RevealKind, 'none'>] } : false}
        animate={
          doReveal
            ? { clipPath: shown ? 'inset(0% 0% 0% 0%)' : CLIP_FROM[reveal as Exclude<RevealKind, 'none'>] }
            : undefined
        }
        transition={{ duration: 1.35, delay, ease: CURTAIN }}
      >
      <m.div
        className={styles.inner}
        style={{
          y: travel ? y : 0,
          top: travel ? `${-travel}%` : 0,
          bottom: travel ? `${-travel}%` : 0,
        }}
      >
        <m.div
          className={styles.scale}
          initial={doReveal ? { scale: 1.22 } : false}
          animate={doReveal ? { scale: shown ? 1 : 1.22 } : undefined}
          transition={{ duration: 1.8, delay, ease: SETTLE }}
        >
          <Image
            ref={imgRef}
            src={asset.src}
            alt={alt ?? asset.alt}
            fill
            sizes={sizes}
            priority={priority}
            quality={quality}
            className={styles.img}
            style={{ objectPosition: objectPosition ?? asset.objectPosition }}
          />
        </m.div>
      </m.div>
      </m.div>
    </div>
  );
});
