import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ListingClient } from '@/components/property/ListingClient';

export const metadata: Metadata = {
  title: 'Developments — AVENOR',
  description:
    'Five buildings in five Indian cities. Plans, specifications and RERA registrations published in full.',
};

export default function DevelopmentsPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: '80vh',
            padding: '180px 80px',
            backgroundColor: 'var(--color-porcelain)',
          }}
        >
          <div className="skeleton-pulse" style={{ height: 120, width: '60%', marginBottom: 40 }} />
          <div className="skeleton-pulse" style={{ height: 420, width: '100%' }} />
        </div>
      }
    >
      <ListingClient />
    </Suspense>
  );
}
