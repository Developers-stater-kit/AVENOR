import React from 'react';
import type { Metadata } from 'next';
import { ListingClient } from '@/components/developments/ListingClient';

export const metadata: Metadata = {
  title: 'Developments — AVENOR',
  description:
    'Five residential buildings in five Indian cities. Plans, specifications and RERA registrations published in full.',
};

export default function DevelopmentsPage() {
  return <ListingClient />;
}
