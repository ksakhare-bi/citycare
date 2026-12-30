import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteShell } from '@/components/SiteShell';
import { SpecialtyDetailClient } from '@/components/SpecialtyDetailClient';
import { SPECIALTY_DETAILS } from '@/data/directory';
import { HOSPITAL_INFO } from '@/data/hospital';

export function generateStaticParams() {
  return SPECIALTY_DETAILS.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = SPECIALTY_DETAILS.find((s) => s.id === slug);
  if (!detail) return { title: `Speciality Not Found | ${HOSPITAL_INFO.name}` };
  return {
    title: `${detail.name} | ${HOSPITAL_INFO.name}, ${HOSPITAL_INFO.city}`,
    description: detail.heroSummary,
  };
}

export default async function SpecialtyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = SPECIALTY_DETAILS.find((s) => s.id === slug);
  if (!detail) notFound();

  return (
    <SiteShell>
      <SpecialtyDetailClient detail={detail} />
    </SiteShell>
  );
}
