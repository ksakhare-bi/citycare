import React from 'react';
import type { Metadata } from 'next';
import { SiteShell } from '@/components/SiteShell';
import { HospitalsClient } from '@/components/HospitalsClient';
import { HOSPITAL_INFO } from '@/data/hospital';

export const metadata: Metadata = {
  title: `Hospitals & Clinics | ${HOSPITAL_INFO.name}`,
  description:
    'Find CityCare Hospital campuses, OPD clinics, parking details, hours, and direct phone numbers across Indore and Ujjain.',
};

export default function HospitalsPage() {
  return (
    <SiteShell>
      <HospitalsClient />
    </SiteShell>
  );
}
