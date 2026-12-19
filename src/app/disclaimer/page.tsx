import React from 'react';
import type { Metadata } from 'next';
import { SITE_CONTENT } from '@/utils/data-content';
import { TextPage } from '@/components/layout/TextPage';

export const metadata: Metadata = { title: 'Disclaimer — AVENOR' };

export default function DisclaimerPage() {
  const { disclaimer } = SITE_CONTENT.legal;
  return (
    <TextPage
      label={disclaimer.label}
      title={disclaimer.title}
      standfirst={disclaimer.standfirst}
      paragraphs={disclaimer.paragraphs}
    />
  );
}
