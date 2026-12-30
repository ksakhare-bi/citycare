import React from 'react';
import type { Metadata } from 'next';
import { SiteShell } from '@/components/SiteShell';
import { PackagesClient } from '@/components/PackagesClient';
import { HOSPITAL_INFO } from '@/data/hospital';

export const metadata: Metadata = {
  title: `Health Packages & Cashless Insurance | ${HOSPITAL_INFO.name}`,
  description:
    'Transparent preventive health check-up packages and cashless TPA insurance guidance at CityCare Hospital, Indore.',
};

export default function PackagesPage() {
  return (
    <SiteShell>
      <PackagesClient />
    </SiteShell>
  );
}
