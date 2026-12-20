import React from 'react';
import type { Metadata } from 'next';
import { SITE_CONTENT } from '@/utils/data-content';
import { PageHead } from '@/components/layout/PageHead';
import { JournalList } from '@/components/journal/JournalList';

export const metadata: Metadata = {
  title: 'Journal — AVENOR',
  description: 'Notes on architecture, light, stone and reading a registration before you visit.',
};

export default function JournalPage() {
  const { journalSection } = SITE_CONTENT;
  return (
    <>
      <PageHead
        eyebrow="Journal"
        lines={['Notes from the', '*drawing* table.']}
        intro={<p>Short, practical writing from the people who draw and build AVENOR&rsquo;s buildings — on light, material, place and buying with clear eyes.</p>}
        aside={<p className="t-mono muted">{journalSection.label} · sample entries for layout</p>}
      />
      <JournalList />
    </>
  );
}
