import React from 'react';
import type { Metadata } from 'next';
import { JournalListClient } from '@/components/journal/JournalListClient';

export const metadata: Metadata = {
  title: 'Journal — AVENOR',
  description: 'Notes on architecture, light, stone and statutory clarity.',
};

export default function JournalPage() {
  return <JournalListClient />;
}
