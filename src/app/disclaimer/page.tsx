import React from 'react';
import type { Metadata } from 'next';
import { SITE_CONTENT } from '@/utils/data-content';
import { TextPage } from '@/components/layout/TextPage';

export const metadata: Metadata = { title: 'Disclaimer — AVENOR' };

export default function DisclaimerPage() {
  const page = SITE_CONTENT.legal.disclaimer;
  return (
    <TextPage
      label={page.label}
      title={page.title}
      standfirst={page.standfirst}
      paragraphs={page.paragraphs}
      related={[{ href: '/privacy', label: 'Privacy notice' }, { href: '/terms', label: 'Terms of use' }, { href: '/contact', label: 'Contact' }]}
    />
  );
}