'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, LayoutGroup, m } from 'motion/react';
import {
  BED_OPTIONS,
  CITIES,
  DEVELOPMENTS,
  SITE_CONTENT,
  SORT_OPTIONS,
  STATUS_OPTIONS,
  getImageById,
  type Development,
} from '@/utils/data-content';
import { TLink } from '@/components/motion/Transition';
import { EASE_SETTLE } from '@/components/motion/Reveal';
import { useAppReducedMotion } from '@/components/motion/MotionProvider';
import { Media } from '@/components/ui/Media';
import { StatusTag } from '@/components/ui/StatusTag';
import { Button } from '@/components/ui/Button';
import styles from './Listing.module.css';

type View = 'gallery' | 'index';

interface Filters {
  status: string;
  city: string;
  homes: string;
  sort: string;
  view: View;
}

const DEFAULTS: Filters = { status: 'all', city: 'all', homes: 'all', sort: 'completion', view: 'gallery' };

function readParams(params: URLSearchParams): Filters {
  const view = params.get('view') === 'index' ? 'index' : 'gallery';
  return {
    status: params.get('status') ?? DEFAULTS.status,
    city: params.get('city') ?? DEFAULTS.city,
    homes: params.get('homes') ?? DEFAULTS.homes,
    sort: params.get('sort') ?? DEFAULTS.sort,
    view,
  };
}

function applyFilters(f: Filters, ignore?: keyof Filters) {
  const list = DEVELOPMENTS.filter((d) => {
    if (ignore !== 'status' && f.status !== 'all' && d.status !== f.status) return false;
    if (ignore !== 'city' && f.city !== 'all' && d.citySlug !== f.city) return false;
    if (ignore !== 'homes' && f.homes !== 'all' && !d.beds.includes(f.homes)) return false;
    return true;
  });
  return [...list].sort((a, b) => {
    if (f.sort === 'name') return a.name.localeCompare(b.name);
    if (f.sort === 'city') return a.city.localeCompare(b.city);
    if (f.sort === 'launched') return a.launchOrder - b.launchOrder;
    return a.completionDate.localeCompare(b.completionDate);
  });
}

/* Editorial rhythm for the gallery: position and proportion repeat every four. */
const RHYTHM = [
  { cls: 'slotA', ratio: '4 / 3', sizes: '(min-width: 1024px) 56vw, 100vw' },
  { cls: 'slotB', ratio: '4 / 5', sizes: '(min-width: 1024px) 32vw, 100vw' },
  { cls: 'slotC', ratio: '4 / 5', sizes: '(min-width: 1024px) 40vw, 100vw' },
  { cls: 'slotD', ratio: '3 / 2', sizes: '(min-width: 1024px) 48vw, 100vw' },
] as const;

function Select({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
}) {
  return (
    <label className={styles.select} htmlFor={id}>
      <span className={styles.selectLabel}>{label}</span>
      <span className={styles.selectBox}>
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </option>
          ))}
        </select>
        <span className={styles.caret} aria-hidden="true" />
      </span>
    </label>
  );
}

function GalleryCard({ dev, index }: { dev: Development; index: number }) {
  const slot = RHYTHM[index % RHYTHM.length]!;
  const imgRef = useRef<HTMLImageElement | null>(null);
  const img = getImageById(dev.cardImageId);
  return (
    <TLink
      href={`/developments/${dev.slug}`}
      className={styles.cardLink}
      expandFrom={() => imgRef.current}
      data-cursor="View"
    >
      <div className={styles.cardMedia} style={{ aspectRatio: slot.ratio }}>
        <Media
          image={img}
          sizes={slot.sizes}
          className={styles.cardFrame}
          objectPosition={dev.indexObjectPosition}
          reveal="up"
          parallax={6}
          imgRef={imgRef}
        />
        <span className={styles.cardTag}>{SITE_CONTENT.developmentDetail.conceptNote}</span>
      </div>
      <div className={styles.cardMeta}>
        <span className={`t-mono ${styles.cardNum}`}>{dev.id}</span>
        <span className={styles.cardName}>{dev.name}</span>
        <span className={styles.cardCity}>{dev.city}</span>
      </div>
      <div className={styles.cardFoot}>
        <StatusTag status={dev.status} label={dev.statusLabel} />
        <span className={styles.cardType}>{dev.type}</span>
      </div>
    </TLink>
  );
}

export function ListingClient() {
  const c = SITE_CONTENT.developmentsPage;
  const reduced = useAppReducedMotion();
  // Server-rendered with the default filters, so the full listing is in the static HTML.
  // Filters from a shared URL are applied before the first client paint after hydration.
  const [f, setF] = useState<Filters>(DEFAULTS);
  useLayoutEffect(() => {
    if (window.location.search) setF(readParams(new URLSearchParams(window.location.search)));
  }, []);
  const [hovered, setHovered] = useState<string | null>(null);

  // Reflect filters in the URL without a navigation, so links are shareable and back stays sane.
  useEffect(() => {
    const sp = new URLSearchParams();
    (Object.keys(DEFAULTS) as Array<keyof Filters>).forEach((k) => {
      if (f[k] !== DEFAULTS[k]) sp.set(k, f[k]);
    });
    const qs = sp.toString();
    const next = qs ? `/developments?${qs}` : '/developments';
    if (next !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(window.history.state, '', next);
    }
  }, [f]);

  const set = useCallback(<K extends keyof Filters>(k: K, v: Filters[K]) => setF((p) => ({ ...p, [k]: v })), []);
  const clear = () => setF((p) => ({ ...DEFAULTS, view: p.view }));

  const list = useMemo(() => applyFilters(f), [f]);
  const statusCounts = useMemo(() => {
    const base = applyFilters(f, 'status');
    return Object.fromEntries(STATUS_OPTIONS.map((s) => [s.value, base.filter((d) => d.status === s.value).length]));
  }, [f]);
  const cityCounts = useMemo(() => {
    const base = applyFilters(f, 'city');
    return Object.fromEntries(CITIES.map((x) => [x.slug, base.filter((d) => d.citySlug === x.slug).length]));
  }, [f]);
  const homesCounts = useMemo(() => {
    const base = applyFilters(f, 'homes');
    return Object.fromEntries(BED_OPTIONS.map((b) => [b.value, base.filter((d) => d.beds.includes(b.value)).length]));
  }, [f]);

  const active = [
    f.status !== 'all' ? { k: 'status' as const, label: STATUS_OPTIONS.find((s) => s.value === f.status)?.label ?? f.status } : null,
    f.city !== 'all' ? { k: 'city' as const, label: CITIES.find((x) => x.slug === f.city)?.name ?? f.city } : null,
    f.homes !== 'all' ? { k: 'homes' as const, label: BED_OPTIONS.find((b) => b.value === f.homes)?.label ?? f.homes } : null,
  ].filter(Boolean) as Array<{ k: 'status' | 'city' | 'homes'; label: string }>;

  const hoveredDev = hovered ? DEVELOPMENTS.find((d) => d.slug === hovered) : null;

  return (
    <div className={styles.page}>
      <header className={`${styles.head} surface-ivory`} data-surface="light">
        <div className={`wrap ${styles.headGrid}`}>
          <p className={`t-meta ${styles.eyebrow} enter-fade`}>{c.eyebrow}</p>
          <h1 className={`t-page ${styles.title}`}>
            <span className={styles.titleText}>
              <span className="line-mask">
                <span className="enter-line" style={{ ['--d' as string]: '0.05s' }}>
                  {c.titleLine1}
                </span>
              </span>
            </span>
            <sup className={`t-mono ${styles.titleCount}`} aria-label={`${DEVELOPMENTS.length} developments`}>
              {String(DEVELOPMENTS.length).padStart(2, '0')}
            </sup>
          </h1>
          <div className={`${styles.intro} enter-fade`} style={{ ['--d' as string]: '0.25s' }}>
            <p className="t-lead">{c.intro}</p>
          </div>
        </div>
      </header>

      <div className={`${styles.bar} surface-ivory`} data-surface="light">
        <div className={`wrap ${styles.barInner}`}>
          <div className={styles.statusRow} role="toolbar" aria-label={`${c.statusLabel} filter`}>
            {[{ value: 'all', label: 'All' }, ...STATUS_OPTIONS].map((s) => {
              const count = s.value === 'all' ? applyFilters(f, 'status').length : statusCounts[s.value] ?? 0;
              const on = f.status === s.value;
              return (
                <button
                  key={s.value}
                  type="button"
                  className={`${styles.chip} ${on ? styles.chipOn : ''}`}
                  aria-pressed={on}
                  disabled={!on && count === 0}
                  onClick={() => set('status', s.value)}
                >
                  {s.label}
                  <sup className="t-mono">{String(count).padStart(2, '0')}</sup>
                  {on ? <m.span layoutId="status-chip" className={styles.chipLine} transition={{ duration: 0.55, ease: EASE_SETTLE }} /> : null}
                </button>
              );
            })}
          </div>

          <div className={styles.selects}>
            <Select
              id="f-city"
              label={c.cityLabel}
              value={f.city}
              onChange={(v) => set('city', v)}
              options={[
                { value: 'all', label: 'All cities' },
                ...CITIES.map((x) => ({ value: x.slug, label: `${x.name} (${cityCounts[x.slug] ?? 0})`, disabled: (cityCounts[x.slug] ?? 0) === 0 && f.city !== x.slug })),
              ]}
            />
            <Select
              id="f-homes"
              label={c.homesLabel}
              value={f.homes}
              onChange={(v) => set('homes', v)}
              options={[
                { value: 'all', label: 'Any size' },
                ...BED_OPTIONS.map((b) => ({ value: b.value, label: `${b.label} (${homesCounts[b.value] ?? 0})`, disabled: (homesCounts[b.value] ?? 0) === 0 && f.homes !== b.value })),
              ]}
            />
            <Select id="f-sort" label={c.sortLabel} value={f.sort} onChange={(v) => set('sort', v)} options={SORT_OPTIONS} />
            <div className={styles.views} role="group" aria-label="Layout">
              {(['gallery', 'index'] as View[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={f.view === v}
                  className={`${styles.viewBtn} ${f.view === v ? styles.viewOn : ''}`}
                  onClick={() => set('view', v)}
                >
                  {v === 'gallery' ? c.viewGallery : c.viewIndex}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className={`${styles.results} surface-ivory`} data-surface="light" aria-label="Developments">
        <div className="wrap">
          <div className={styles.meta}>
            <p className="t-mono muted" aria-live="polite">
              Showing {String(list.length).padStart(2, '0')} of {String(DEVELOPMENTS.length).padStart(2, '0')}
            </p>
            {active.length > 0 ? (
              <div className={styles.active}>
                {active.map((a) => (
                  <button key={a.k} type="button" className={styles.activeChip} onClick={() => set(a.k, 'all')} aria-label={`Remove filter ${a.label}`}>
                    {a.label}
                    <span aria-hidden="true" className={styles.x} />
                  </button>
                ))}
                <button type="button" className={`u-link ${styles.clear}`} onClick={clear}>
                  {c.emptyClear}
                </button>
              </div>
            ) : null}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {list.length === 0 ? (
              <m.div
                key="empty"
                className={styles.empty}
                initial={{ opacity: 0, y: reduced ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE_SETTLE }}
              >
                <div className={styles.emptyMark} aria-hidden="true">
                  <span />
                </div>
                <div className={styles.emptyText}>
                  <h2 className="t-h3">{c.emptyTitle}</h2>
                  <p className="t-body muted">{c.emptyBody}</p>
                  <div className={styles.emptyActions}>
                    <Button variant="solid" onClick={clear}>
                      {c.emptyClear}
                    </Button>
                    <Button variant="text" href="/contact">
                      {c.emptyEnquire}
                    </Button>
                  </div>
                </div>
              </m.div>
            ) : f.view === 'gallery' ? (
              <m.div
                key={`g-${f.status}-${f.city}-${f.homes}-${f.sort}`}
                className={styles.gallery}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE_SETTLE }}
              >
                {list.map((dev, i) => (
                  <div key={dev.slug} className={`${styles.card} ${styles[RHYTHM[i % RHYTHM.length]!.cls]}`}>
                    <GalleryCard dev={dev} index={i} />
                  </div>
                ))}
              </m.div>
            ) : (
              <m.div
                key="index"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE_SETTLE }}
                className={styles.index}
                onPointerLeave={() => setHovered(null)}
              >
                <div className={styles.indexHead} aria-hidden="true">
                  <span>No.</span>
                  <span>Development</span>
                  <span>City</span>
                  <span>Homes</span>
                  <span>Completion</span>
                  <span>Status</span>
                </div>
                <LayoutGroup>
                  <ul>
                    {list.map((dev) => {
                      const thumb = getImageById(dev.cardImageId);
                      return (
                        <m.li key={dev.slug} layout={!reduced} transition={{ duration: 0.6, ease: EASE_SETTLE }}>
                          <TLink
                            href={`/developments/${dev.slug}`}
                            className={`${styles.row} ${hovered && hovered !== dev.slug ? styles.rowDim : ''}`}
                            onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(dev.slug)}
                            data-cursor="View"
                          >
                            <span className={`t-mono ${styles.rowNum}`}>{dev.id}</span>
                            <span className={styles.rowThumb} aria-hidden="true">
                              <Image src={thumb.src} alt="" fill sizes="120px" style={{ objectFit: 'cover', objectPosition: dev.indexObjectPosition }} />
                            </span>
                            <span className={styles.rowName}>{dev.name}</span>
                            <span className={styles.rowCity}>{dev.city}</span>
                            <span className={styles.rowType}>{dev.type}</span>
                            <span className={`t-mono ${styles.rowDate}`}>{dev.completionShort}</span>
                            <span className={styles.rowStatus}>
                              <StatusTag status={dev.status} label={dev.statusLabel} />
                            </span>
                          </TLink>
                        </m.li>
                      );
                    })}
                  </ul>
                </LayoutGroup>
                <p className={`t-mono muted ${styles.indexNote}`} aria-hidden="true">
                  {hoveredDev ? `${hoveredDev.name} · ${hoveredDev.standfirst}` : '\u00a0'}
                </p>
              </m.div>
            )}
          </AnimatePresence>

          <p className={`t-small muted ${styles.footnote}`}>{c.footnote}</p>
        </div>
      </section>
    </div>
  );
}
