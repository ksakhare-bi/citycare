import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { SiteShell } from '@/components/SiteShell';
import { WhyChooseBento } from '@/components/WhyChooseBento';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { getButtonClasses } from '@/components/ui/Button';
import { HOSPITAL_INFO, LEADERSHIP_QUOTE } from '@/data/hospital';

export const metadata: Metadata = {
  title: `About Us | ${HOSPITAL_INFO.name}, ${HOSPITAL_INFO.city}`,
  description:
    'Learn about CityCare Hospital’s 28+ year mission, NABH accreditation, medical leadership, and family-first care standards in Indore.',
};

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="bg-white pt-8">
        <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'About Us' }]} />

          <div className="mt-6 grid grid-cols-1 items-center gap-10 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-teal px-3.5 py-1 text-[14px] font-medium text-primary-teal-text border border-border-subtle">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {HOSPITAL_INFO.accreditation}
              </span>
              <h1 className="mt-4 text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-dark-text sm:text-[40px]">
                28+ years of calm, transparent healthcare in {HOSPITAL_INFO.city}
              </h1>
              <p className="mt-4 text-[16px] leading-[1.65] text-body-text">
                Founded in 1998 on AB Road, Vijay Nagar, CityCare Hospital was
                built around a simple belief: families deserve clear medical
                answers, honest pricing, and accredited clinical safety without
                feeling rushed or overwhelmed.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/doctors"
                  className={getButtonClasses({ variant: 'primary' })}
                >
                  Meet our doctors
                </Link>
                <Link
                  href="/hospitals"
                  className={getButtonClasses({ variant: 'secondary' })}
                >
                  Visit our campuses
                </Link>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-soft-blue lg:col-span-6">
              <Image
                src="/images/hero-banner.jpg"
                alt="CityCare Hospital leadership team inside the main atrium"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 580px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Reuse Narayana-style 4×2 staggered bento grid */}
        <WhyChooseBento />

        {/* Leadership Vision */}
        <section className="overflow-hidden bg-gradient-to-r from-soft-blue via-soft-teal to-page-bg pb-12">
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-end gap-8 px-4 pt-12 md:px-6 lg:grid-cols-12 lg:px-8 lg:pt-14">
            <div className="pb-8 lg:col-span-7 lg:pb-14">
              <blockquote className="text-[26px] font-bold leading-[1.2] text-dark-text sm:text-[34px]">
                &ldquo;{LEADERSHIP_QUOTE.quote}&rdquo;
              </blockquote>
              <p className="mt-4 max-w-[56ch] text-[16px] leading-[1.65] text-body-text">
                {LEADERSHIP_QUOTE.body}
              </p>
              <p className="mt-5 text-[18px] font-bold text-primary-blue">
                {LEADERSHIP_QUOTE.name}
              </p>
              <p className="text-[14px] text-muted-text">
                {LEADERSHIP_QUOTE.role}
              </p>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-t-[20px] lg:col-span-5">
              <Image
                src={LEADERSHIP_QUOTE.photo}
                alt={LEADERSHIP_QUOTE.photoAlt}
                fill
                sizes="360px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
