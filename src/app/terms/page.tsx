import React from 'react';
import type { Metadata } from 'next';
import { SITE_CONTENT } from '@/utils/data-content';
import { TextPage } from '@/components/layout/TextPage';

export const metadata: Metadata = { title: 'Terms of use — AVENOR' };

export default function TermsPage() {
  const { terms } = SITE_CONTENT.legal;
  return (
    <TextPage
      label={terms.label}
      title={terms.title}
      standfirst={terms.standfirst}
      paragraphs={terms.paragraphs}
    />
  );
}
