/**
 * AVENOR — Centralized Content & Data Utility (`data-content.ts`)
 * Single typed access point for all copy, JSON data, images, and navigation.
 * Swap JSON files under `/src/data/` to re-skin this agency template for any client.
 */

import siteData from '@/data/site.json';
import developmentsData from '@/data/developments.json';
import citiesData from '@/data/cities.json';
import journalData from '@/data/journal.json';
import imagesData from '@/data/images.json';

export type DevelopmentStatus =
  | 'in-planning'
  | 'launching'
  | 'under-construction'
  | 'ready'
  | 'completed';

export type JournalCategory = 'All' | 'Architecture' | 'Materials' | 'Buying' | 'Places';

export interface ImageAsset {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  objectPosition: string;
  showConceptTag: boolean;
  caption: string;
}

export interface CityItem {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  coordLabel: string;
  development: string;
  developmentSlug: string;
  imageId: string;
  caption: string;
  note: string;
  travel: string;
  anchor: 'start' | 'end';
}

export interface PlanTab {
  id: string;
  label: string;
  caption: string;
  heading: string;
  downloadLabel: string;
  rooms: Array<{ room: string; area: string }>;
}

export interface Development {
  id: string;
  slug: string;
  name: string;
  city: string;
  citySlug: string;
  neighbourhood: string;
  type: string;
  beds: string[];
  status: DevelopmentStatus;
  statusLabel: string;
  completionDate: string;
  handover: string;
  launchOrder: number;
  rera: string;
  homes: string;
  carpetArea: string;
  sizesLine: string;
  architect: string;
  completion: string;
  completionShort: string;
  standfirst: string;
  body: string;
  heroImageId: string;
  cardImageId: string;
  indexObjectPosition: string;
  detailObjectPosition: string;
  gallery: string[];
  facts: Array<{ label: string; value: string }>;
  features: Array<{ numeral: string; title: string; text: string }>;
  plans: PlanTab[];
  specs: Array<{ element: string; spec: string; placeholder: boolean }>;
  locationHeading: string;
  locationNote: string;
  travelTimes: Array<{ place: string; value: string }>;
  documents: Array<{ title: string; meta: string }>;
  closingHeading: string;
}

export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'pullQuote'; text: string }
  | { type: 'sunPath'; caption: string }
  | { type: 'wideFigure'; imageId: string; caption: string };

export interface JournalEntry {
  slug: string;
  title: string;
  category: Exclude<JournalCategory, 'All'>;
  readTime: string;
  deck: string;
  author: string;
  authorRole: string;
  date: string;
  imageId: string;
  lead: boolean;
  standfirst: string;
  blocks: ArticleBlock[];
}

export const SITE_CONTENT = siteData;
export const DEVELOPMENTS = developmentsData as Development[];
export const CITIES = citiesData as CityItem[];
export const JOURNAL_ENTRIES = journalData as JournalEntry[];
export const IMAGES = imagesData as Record<string, ImageAsset>;

export const STATUS_OPTIONS: Array<{ value: DevelopmentStatus; label: string }> = [
  { value: 'in-planning', label: 'In planning' },
  { value: 'launching', label: 'Launching [year]' },
  { value: 'under-construction', label: 'Under construction' },
  { value: 'ready', label: 'Ready to move in' },
  { value: 'completed', label: 'Completed' },
];

export const BED_OPTIONS = [
  { value: '3-bed', label: '3 bed' },
  { value: '4-bed', label: '4 bed' },
  { value: '5-bed', label: '5 bed' },
  { value: 'villa', label: 'Villa' },
];

export const SORT_OPTIONS = [
  { value: 'completion', label: 'Completion date' },
  { value: 'launched', label: 'Recently launched' },
  { value: 'city', label: 'City (A to Z)' },
  { value: 'name', label: 'Name (A to Z)' },
];

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  'All',
  'Architecture',
  'Materials',
  'Buying',
  'Places',
];

export function getImageById(id: string): ImageAsset {
  return IMAGES[id] ?? IMAGES['IMG-01']!;
}

export function getDevelopmentBySlug(slug: string): Development | undefined {
  return DEVELOPMENTS.find((dev) => dev.slug === slug);
}

export function getCityBySlug(slug: string): CityItem | undefined {
  return CITIES.find((city) => city.slug === slug);
}

export function getJournalBySlug(slug: string): JournalEntry | undefined {
  return JOURNAL_ENTRIES.find((entry) => entry.slug === slug);
}

export function getNextJournalEntries(currentSlug: string, count = 2): JournalEntry[] {
  return JOURNAL_ENTRIES.filter((entry) => entry.slug !== currentSlug).slice(0, count);
}
