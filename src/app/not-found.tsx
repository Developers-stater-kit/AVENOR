import React from 'react';
import { SITE_CONTENT } from '@/utils/data-content';
import { TextPage } from '@/components/layout/TextPage';

export default function NotFound() {
  const { notFound } = SITE_CONTENT;
  return (
    <TextPage
      label={notFound.label}
      title={notFound.title}
      standfirst={notFound.standfirst}
      ctaLabel={notFound.cta}
    />
  );
}
