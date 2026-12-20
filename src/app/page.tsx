import React from 'react';
import dynamic from 'next/dynamic';
import { Hero } from '@/components/home/Hero';
import { Introduction } from '@/components/home/Introduction';

// Below the first screen: split into their own chunks, still server-rendered.
const Signature = dynamic(() => import('@/components/home/Signature').then((m) => m.Signature));
const PortfolioIndex = dynamic(() => import('@/components/home/PortfolioIndex').then((m) => m.PortfolioIndex));
const Featured = dynamic(() => import('@/components/home/Featured').then((m) => m.Featured));
const Philosophy = dynamic(() => import('@/components/home/Philosophy').then((m) => m.Philosophy));
const Locations = dynamic(() => import('@/components/home/Locations').then((m) => m.Locations));
const Lifestyle = dynamic(() => import('@/components/home/Lifestyle').then((m) => m.Lifestyle));
const Credibility = dynamic(() => import('@/components/home/Credibility').then((m) => m.Credibility));
const JournalTeaser = dynamic(() => import('@/components/home/JournalTeaser').then((m) => m.JournalTeaser));
const Enquiry = dynamic(() => import('@/components/home/Enquiry').then((m) => m.Enquiry));

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <Signature />
      <PortfolioIndex />
      <Featured />
      <Philosophy />
      <Locations />
      <Lifestyle />
      <Credibility />
      <JournalTeaser />
      <Enquiry />
    </>
  );
}
