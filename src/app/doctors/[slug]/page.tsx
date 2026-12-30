import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteShell } from '@/components/SiteShell';
import { DoctorProfileClient } from '@/components/DoctorProfileClient';
import { ALL_DOCTORS } from '@/data/directory';
import { HOSPITAL_INFO } from '@/data/hospital';

export function generateStaticParams() {
  return ALL_DOCTORS.map((doc) => ({ slug: doc.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = ALL_DOCTORS.find((d) => d.id === slug);
  if (!doctor) return { title: `Doctor Not Found | ${HOSPITAL_INFO.name}` };
  return {
    title: `${doctor.name} — ${doctor.specialty} | ${HOSPITAL_INFO.name}`,
    description: `${doctor.credentials}. ${doctor.bio}`,
  };
}

export default async function DoctorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = ALL_DOCTORS.find((d) => d.id === slug);
  if (!doctor) notFound();

  return (
    <SiteShell>
      <DoctorProfileClient doctor={doctor} />
    </SiteShell>
  );
}
