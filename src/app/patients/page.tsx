import React from 'react';
import type { Metadata } from 'next';
import { SiteShell } from '@/components/SiteShell';
import { PatientsClient } from '@/components/PatientsClient';
import { HOSPITAL_INFO } from '@/data/hospital';

export const metadata: Metadata = {
  title: `Patients & Visitors Guide | ${HOSPITAL_INFO.name}`,
  description:
    'Pre-visit checklist, OPD timings, visiting hours, parking instructions, and FAQs for CityCare Hospital, Indore.',
};

export default function PatientsPage() {
  return (
    <SiteShell>
      <PatientsClient />
    </SiteShell>
  );
}
