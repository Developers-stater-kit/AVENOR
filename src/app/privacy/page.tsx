import React from 'react';
import type { Metadata } from 'next';
import { SITE_CONTENT } from '@/utils/data-content';
import { TextPage } from '@/components/layout/TextPage';

export const metadata: Metadata = { title: 'Privacy notice — AVENOR' };

export default function PrivacyPage() {
  const { privacy } = SITE_CONTENT.legal;
  return (
    <TextPage
      label={privacy.label}
      title={privacy.title}
      standfirst={privacy.standfirst}
      paragraphs={privacy.paragraphs}
    />
  );
}
