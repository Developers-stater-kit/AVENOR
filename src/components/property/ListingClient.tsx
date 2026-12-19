'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  BED_OPTIONS,
  CITIES,
  DEVELOPMENTS,
  SORT_OPTIONS,
  STATUS_OPTIONS,
  getImageById,
} from '@/utils/data-content';
import { Container } from '@/components/layout/Container';
import { PropertyCard } from './PropertyCard';
import { StatusTag } from '@/components/ui/StatusTag';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import styles from './Listing.module.css';

export function ListingClient() {
  const router = useRouter();
  const params = useSearchParams();

  const [query, setQuery] = useState(params.get('q') ?? '');
  const [city, setCity] = useState(params.get('city') ?? 'all');
  const [status, setStatus] = useState(params.get('status') ?? 'all');
  const [homes, setHomes] = useState(params.get('homes') ?? 'all');
  const [sort, setSort] = useState(params.get('sort') ?? 'completion');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const sp = new URLSearchParams();
    if (query) sp.set('q', query);
    if (city !== 'all') sp.set('city', city);
    if (status !== 'all') sp.set('status', status);
    if (homes !== 'all') sp.set('homes', homes);
    if (sort !== 'completion') sp.set('sort', sort);
    const qs = sp.toString();
    router.replace(qs ? `/developments?${qs}` : '/developments', { scroll: false });
  }, [query, city, status, homes, sort, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = DEVELOPMENTS.filter((dev) => {
      if (city !== 'all' && dev.citySlug !== city) return false;
      if (status !== 'all' && dev.status !== status) return false;
      if (homes !== 'all' && !dev.beds.includes(homes)) return false;
      if (
        q &&
        !`${dev.name} ${dev.city} ${dev.neighbourhood} ${dev.type}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'city') return a.city.localeCompare(b.city);
      if (sort === 'launched') return a.launchOrder - b.launchOrder;
      return a.completionDate.localeCompare(b.completionDate);
    });
  }, [query, city, status, homes, sort]);

  const clearAll = () => {
    setQuery('');
    setCity('all');
    setStatus('all');
    setHomes('all');
    setSort('completion');
  };

  const activeChips = [
    city !== 'all' ? { label: CITIES.find((c) => c.slug === city)?.name ?? city, clear: () => setCity('all') } : null,
    status !== 'all' ? { label: STATUS_OPTIONS.find((s) => s.value === status)?.label ?? status, clear: () => setStatus('all') } : null,
    homes !== 'all' ? { label: BED_OPTIONS.find((b) => b.value === homes)?.label ?? homes, clear: () => setHomes('all') } : null,
    query ? { label: `"${query}"`, clear: () => setQuery('') } : null,
  ].filter(Boolean) as Array<{ label: string; clear: () => void }>;

  const prakarImg = getImageById('IMG-05');
  const slotClasses = [styles.slot0, styles.slot1, styles.slot2, styles.slot3, styles.slot4];
  const slotRatios: Array<'3:2' | '4:5' | '1:1'> = ['3:2', '4:5', '4:5', '1:1', '4:5'];

  return (
    <section className={styles.page}>
      <Container>
        <div className={styles.stack}>
          <div className={styles.titleRow}>
            <h1 className={`${styles.title} t-h1-page`}>Developments</h1>
            <p className={`${styles.intro} t-body`}>
              Five buildings in five cities. Each page publishes the plans, the specification and
              the RERA registration.
            </p>
          </div>

          {/* Desktop filters */}
          <div className={styles.filterRow}>
            <div className={styles.searchWrap}>
              <label htmlFor="dev-search" className={styles.filterLabel}>
                Search
              </label>
              <div className={styles.inputBox}>
                <Icon name="search" size={16} />
                <input
                  id="dev-search"
                  type="search"
                  placeholder="Name, city or neighbourhood"
                  value={query}
                  onFocus={() => setSuggestOpen(true)}
                  onBlur={() => window.setTimeout(() => setSuggestOpen(false), 160)}
                  onChange={(e) => setQuery(e.target.value)}
                  className={styles.searchInput}
                />
              </div>
              {suggestOpen && query.length > 0 ? (
                <div className={styles.suggestPanel}>
                  <div className={styles.suggestGroup}>Developments</div>
                  {DEVELOPMENTS.filter((d) =>
                    `${d.name} ${d.city}`.toLowerCase().includes(query.toLowerCase()),
                  ).map((d) => (
                    <button
                      key={d.slug}
                      type="button"
                      className={styles.suggestItem}
                      onMouseDown={() => {
                        setQuery(d.name);
                        setSuggestOpen(false);
                      }}
                    >
                      <span>{d.name}</span>
                      <span style={{ color: 'var(--color-lichen)' }}>{d.city}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className={styles.selectWrap}>
              <label htmlFor="dev-city" className={styles.filterLabel}>City</label>
              <select
                id="dev-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={styles.selectField}
              >
                <option value="all">All cities (5)</option>
                {CITIES.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name} (1)</option>
                ))}
              </select>
            </div>

            <div className={styles.selectWrap}>
              <label htmlFor="dev-status" className={styles.filterLabel}>Status</label>
              <select
                id="dev-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className={styles.selectField}
              >
                <option value="all">All</option>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>

            <div className={styles.selectWrap}>
              <label htmlFor="dev-homes" className={styles.filterLabel}>Homes</label>
              <select
                id="dev-homes"
                value={homes}
                onChange={(e) => setHomes(e.target.value)}
                className={styles.selectField}
              >
                <option value="all">Any size</option>
                {BED_OPTIONS.map((b) => (
                  <option key={b.value} value={b.value}>{b.label}</option>
                ))}
              </select>
            </div>

            <div className={styles.selectWrap}>
              <label htmlFor="dev-sort" className={styles.filterLabel}>Sort</label>
              <select
                id="dev-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className={styles.selectField}
              >
                {SORT_OPTIONS.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>

            <div className={styles.viewToggle} role="group" aria-label="View mode">
              <button
                type="button"
                aria-pressed={view === 'grid'}
                aria-label="Grid view"
                className={`${styles.viewBtn} ${view === 'grid' ? styles.viewBtnActive : ''}`.trim()}
                onClick={() => setView('grid')}
              >
                <Icon name="grid" size={18} />
              </button>
              <button
                type="button"
                aria-pressed={view === 'list'}
                aria-label="List view"
                className={`${styles.viewBtn} ${view === 'list' ? styles.viewBtnActive : ''}`.trim()}
                onClick={() => setView('list')}
              >
                <Icon name="list" size={18} />
              </button>
            </div>
          </div>

          {/* Mobile filter bar */}
          <div className={styles.mobileFilterBar}>
            <div className={styles.inputBox} style={{ flex: 1 }}>
              <Icon name="search" size={16} />
              <input
                type="search"
                placeholder="Search developments"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className={styles.searchInput}
              />
            </div>
            <button
              type="button"
              className={styles.mobileFilterBtn}
              onClick={() => setSheetOpen(true)}
            >
              <Icon name="filter" size={16} />
              <span>Filters</span>
            </button>
          </div>

          {/* Meta row */}
          <div className={styles.metaRow}>
            <span>
              Showing {filtered.length} of {DEVELOPMENTS.length}
            </span>
            <div className={styles.statusKey}>
              <StatusTag status="under-construction" label="Under construction" />
              <StatusTag status="completed" label="Completed / Ready" />
              <StatusTag status="in-planning" label="In planning" />
            </div>
          </div>

          {activeChips.length > 0 ? (
            <div className={styles.chipsRow}>
              {activeChips.map((chip) => (
                <button key={chip.label} type="button" className={styles.chip} onClick={chip.clear}>
                  <span>{chip.label}</span>
                  <Icon name="close" size={14} />
                </button>
              ))}
              <button type="button" className={styles.clearBtn} onClick={clearAll}>
                Clear all
              </button>
            </div>
          ) : null}

          {/* Results */}
          {filtered.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyText}>
                <h2 className={styles.emptyTitle}>
                  No developments match those filters yet.
                </h2>
                <p className="t-body" style={{ color: 'var(--color-lichen)' }}>
                  Prakar, our Ahmedabad project, is in planning. Its drawings are already published.
                </p>
                <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                  <Button href="/developments/prakar" variant="secondary">
                    See Prakar
                  </Button>
                  <Button variant="text" onClick={clearAll}>
                    Clear filters
                  </Button>
                </div>
              </div>
              <div className={styles.emptyImg}>
                <Image
                  src={prakarImg.src}
                  alt={prakarImg.alt}
                  fill
                  sizes="(min-width:1280px) 411px, 100vw"
                  style={{ objectFit: 'cover', objectPosition: '50% 45%' }}
                />
              </div>
            </div>
          ) : view === 'grid' ? (
            <div className={styles.cardGrid}>
              {filtered.map((dev, idx) => (
                <PropertyCard
                  key={dev.slug}
                  development={dev}
                  size={idx < 2 ? 'large' : 'standard'}
                  ratio={slotRatios[idx % slotRatios.length]}
                  className={filtered.length === DEVELOPMENTS.length ? slotClasses[idx] : ''}
                />
              ))}
            </div>
          ) : (
            <div className={styles.listGrid}>
              {filtered.map((dev) => (
                <Link key={dev.slug} href={`/developments/${dev.slug}`} className={styles.listRow}>
                  <span style={{ color: 'var(--color-bronze-text)', fontWeight: 600, fontSize: 13 }}>
                    {dev.id}
                  </span>
                  <span className={styles.listName}>{dev.name}</span>
                  <span>{dev.city}</span>
                  <StatusTag status={dev.status} label={dev.statusLabel} />
                  <span style={{ color: 'var(--color-lichen)', fontSize: 13 }}>{dev.sizesLine}</span>
                  <Icon name="arrow" size={18} />
                </Link>
              ))}
            </div>
          )}

          <p className={styles.footnote}>
            All five developments are fictional showcase projects, for layout only.
          </p>
        </div>
      </Container>

      {sheetOpen ? (
        <div className={styles.sheetScrim} onClick={() => setSheetOpen(false)}>
          <div className={styles.sheet} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Filters">
            <div className={styles.sheetHeader}>
              <h2 className={styles.sheetTitle}>Filters</h2>
              <button type="button" onClick={() => setSheetOpen(false)} aria-label="Close filters" style={{ width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="close" size={20} />
              </button>
            </div>

            <div>
              <p className="t-label" style={{ marginBottom: 10 }}>City</p>
              <div className={styles.sheetChipRow}>
                <button type="button" className={`${styles.sheetChip} ${city === 'all' ? styles.sheetChipActive : ''}`.trim()} onClick={() => setCity('all')}>All</button>
                {CITIES.map((c) => (
                  <button key={c.slug} type="button" className={`${styles.sheetChip} ${city === c.slug ? styles.sheetChipActive : ''}`.trim()} onClick={() => setCity(c.slug)}>
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="t-label" style={{ marginBottom: 10 }}>Homes</p>
              <div className={styles.sheetChipRow}>
                <button type="button" className={`${styles.sheetChip} ${homes === 'all' ? styles.sheetChipActive : ''}`.trim()} onClick={() => setHomes('all')}>Any</button>
                {BED_OPTIONS.map((b) => (
                  <button key={b.value} type="button" className={`${styles.sheetChip} ${homes === b.value ? styles.sheetChipActive : ''}`.trim()} onClick={() => setHomes(b.value)}>
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Button variant="secondary" onClick={clearAll}>Clear</Button>
              <Button variant="primary" fullWidth onClick={() => setSheetOpen(false)}>
                Show {filtered.length} {filtered.length === 1 ? 'development' : 'developments'}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
