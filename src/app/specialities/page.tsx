import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { HOSPITAL_INFO, SPECIALTIES } from '@/data/hospital';

export const metadata: Metadata = {
  title: `Centres of Excellence & Specialities | ${HOSPITAL_INFO.name}`,
  description:
    'Explore all multi-specialty departments, diagnostic programmes, and specialist teams at CityCare Hospital, Indore.',
};

export default function SpecialitiesPage() {
  return (
    <SiteShell>
      <div className="bg-white pb-16 pt-8">
        <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Specialities' }]} />

          <h1 className="mt-4 text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-dark-text sm:text-[36px]">
            Centres of Excellence &amp; Specialities
          </h1>
          <p className="mt-2 max-w-[62ch] text-[16px] text-muted-text">
            Plain-language overview of every department at CityCare Hospital,{' '}
            {HOSPITAL_INFO.city}. Choose a speciality to see care programmes,
            specialists, and FAQs.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SPECIALTIES.map((spec) => (
              <Link
                key={spec.id}
                href={`/specialities/${spec.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-border-subtle bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-shadow hover:border-primary-blue hover:shadow-[0_6px_18px_rgba(15,23,42,0.1)]"
              >
                <div className="relative aspect-[4/3] w-full bg-soft-blue">
                  <Image
                    src={spec.image}
                    alt={spec.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 290px"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-[18px] font-bold text-dark-text group-hover:text-primary-blue">
                    {spec.name}
                  </h2>
                  <p className="mt-2 flex-1 text-[14px] leading-[1.55] text-body-text">
                    {spec.shortDescription}
                  </p>
                  <p className="mt-3 text-[14px] text-muted-text">
                    {spec.opdDays}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary-blue">
                    <span>Explore department</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
