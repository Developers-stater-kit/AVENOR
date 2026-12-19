import React from 'react';
import dynamic from 'next/dynamic';
import { Hero } from '@/components/home/Hero';
import { Credibility } from '@/components/home/Credibility';
import { JournalTeaser } from '@/components/home/JournalTeaser';

// Lazy-load interactive and scroll-linked below-the-fold sections for faster initial load.
const Manifesto = dynamic(() =>
  import('@/components/home/Manifesto').then((mod) => mod.Manifesto),
);
const DevelopmentsIndex = dynamic(() =>
  import('@/components/home/DevelopmentsIndex').then((mod) => mod.DevelopmentsIndex),
);
const Signature = dynamic(() =>
  import('@/components/home/Signature').then((mod) => mod.Signature),
);
const Philosophy = dynamic(() =>
  import('@/components/home/Philosophy').then((mod) => mod.Philosophy),
);
const Locations = dynamic(() =>
  import('@/components/home/Locations').then((mod) => mod.Locations),
);
const Residents = dynamic(() =>
  import('@/components/home/Residents').then((mod) => mod.Residents),
);
const Enquiry = dynamic(() =>
  import('@/components/home/Enquiry').then((mod) => mod.Enquiry),
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifesto />
      <DevelopmentsIndex />
      <Signature />
      <Philosophy />
      <Locations />
      <Credibility />
      <Residents />
      <JournalTeaser />
      <Enquiry />
    </>
  );
}
