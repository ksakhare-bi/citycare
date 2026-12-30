import React from 'react';
import type { Metadata } from 'next';
import { SiteShell } from '@/components/SiteShell';
import { DoctorsDirectoryClient } from '@/components/DoctorsDirectoryClient';
import { HOSPITAL_INFO } from '@/data/hospital';

export const metadata: Metadata = {
  title: `Find a Doctor in ${HOSPITAL_INFO.city} | ${HOSPITAL_INFO.name}`,
  description:
    'Search and filter experienced specialists by department, campus, and spoken language at CityCare Hospital, Indore.',
};

export default async function DoctorsPage({
  searchParams,
}: {
  searchParams: Promise<{ specialty?: string; campus?: string }>;
}) {
  const params = await searchParams;
  return (
    <SiteShell>
      <DoctorsDirectoryClient
        initialSpecialty={params.specialty ?? ''}
        initialCampus={params.campus ?? ''}
      />
    </SiteShell>
  );
}
