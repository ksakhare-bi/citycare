'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Phone, Star } from 'lucide-react';
import { ALL_DOCTORS, type SpecialtyDetail } from '@/data/directory';
import { HOSPITAL_INFO } from '@/data/hospital';
import { Breadcrumb } from './ui/Breadcrumb';
import { Button } from './ui/Button';
import { useSiteShell } from './SiteShell';

export function SpecialtyDetailClient({ detail }: { detail: SpecialtyDetail }) {
  const { openBooking } = useSiteShell();

  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const [activeSubIdx, setActiveSubIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeGroup = detail.programmeGroups[activeGroupIdx] ?? detail.programmeGroups[0];
  const activeTab = activeGroup?.tabs[activeSubIdx] ?? activeGroup?.tabs[0];

  const linkedDoctors = ALL_DOCTORS.filter((d) => d.specialty === detail.name);

  return (
    <div className="bg-white">
      {/* 1. Full-Bleed Dark-Scrim Banner (Narayana CoE pattern) */}
      <section className="relative overflow-hidden bg-dark-text">
        <Image
          src={detail.bannerImage}
          alt={detail.bannerAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0d1924]/92 via-[#0f1f2e]/75 to-[#0d1924]/45"
        />

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 py-14 md:px-6 md:py-20 lg:px-8">
          <Breadcrumb
            tone="light"
            items={[
              { label: 'Centres of Excellence', href: '/specialities' },
              { label: detail.name },
            ]}
          />
          <h1 className="mt-5 max-w-[20ch] text-[34px] font-bold leading-[1.14] tracking-[-0.025em] text-white sm:text-[46px]">
            {detail.name}
          </h1>
          <p className="mt-4 max-w-[54ch] text-[16px] leading-[1.6] text-white/90 sm:text-[17px]">
            {detail.heroSummary}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/doctors?specialty=${encodeURIComponent(detail.name)}`}
              className="inline-flex min-h-[46px] items-center justify-center rounded-[8px] bg-white px-6 text-[15px] font-semibold text-primary-blue transition-colors hover:bg-soft-blue"
            >
              Find a Specialist
            </Link>
            {detail.id === 'emergency' ? (
              <a
                href={HOSPITAL_INFO.emergencyPhoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[8px] bg-emergency px-6 text-[15px] font-semibold text-white hover:bg-emergency-hover"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {HOSPITAL_INFO.emergencyPhoneDisplay}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openBooking({ specialty: detail.name })}
                className="inline-flex min-h-[46px] items-center justify-center rounded-[8px] border border-white/40 bg-white/10 px-6 text-[15px] font-semibold text-white hover:bg-white/20 cursor-pointer"
              >
                Book in {detail.name}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. Our Achievements Bento (Tall Photo Left + 2×2 Stat Tiles Right) */}
      <section className="mx-auto max-w-[1240px] px-4 py-14 md:px-6 md:py-16 lg:px-8">
        <h2 className="text-center text-[26px] font-bold tracking-[-0.02em] text-dark-text sm:text-[32px]">
          Our Achievements
        </h2>

        <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="relative min-h-[300px] overflow-hidden rounded-[18px] bg-dark-text lg:col-span-5 lg:min-h-[340px]">
            <Image
              src={detail.featureImage}
              alt={detail.featureTitle}
              fill
              sizes="(max-width: 1023px) 100vw, 480px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/35 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <h3 className="text-[22px] font-bold leading-[1.25] text-white">
                {detail.featureTitle}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.5] text-white/90">
                {detail.featureSummary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {detail.stats.map((stat) => (
              <div
                key={stat.value}
                className="flex flex-col justify-center rounded-[18px] border border-border-subtle bg-soft-blue-subtle p-6"
              >
                <p className="text-[32px] font-bold leading-none text-dark-text sm:text-[36px]">
                  {stat.value}
                </p>
                <p className="mt-3 text-[15px] leading-[1.5] text-body-text">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Working 2-Tier Care Programmes Tabs (Narayana pattern, fully populated) */}
      <section className="border-y border-border-subtle bg-page-bg py-14 md:py-16">
        <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
          <h2 className="text-center text-[26px] font-bold tracking-[-0.02em] text-dark-text sm:text-[32px]">
            {detail.name} Care Programmes
          </h2>

          {/* Tier 1 Tabs */}
          <div
            className="mt-8 flex flex-wrap justify-center gap-6 border-b border-border-subtle"
            role="tablist"
            aria-label="Care programme groups"
          >
            {detail.programmeGroups.map((group, idx) => {
              const isActive = idx === activeGroupIdx;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveGroupIdx(idx);
                    setActiveSubIdx(0);
                  }}
                  className={`border-b-2 pb-3 text-[16px] font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'border-primary-blue text-primary-blue'
                      : 'border-transparent text-muted-text hover:text-dark-text'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          {/* Tier 2 Pills */}
          {activeGroup && (
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              {activeGroup.tabs.map((tab, idx) => {
                const active = idx === activeSubIdx;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveSubIdx(idx)}
                    className={`rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-primary-blue text-white'
                        : 'border border-border-subtle bg-white text-dark-text hover:border-primary-blue'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Active Tab Content */}
          {activeTab && (
            <div className="mx-auto mt-6 max-w-[820px] rounded-[16px] border border-border-subtle bg-white p-6 sm:p-8 shadow-[0_2px_10px_rgba(15,23,42,0.05)]">
              <h3 className="text-[21px] font-bold text-dark-text">
                {activeTab.label}
              </h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-body-text">
                {activeTab.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {activeTab.conditions.map((cond) => (
                  <span
                    key={cond}
                    className="rounded-full bg-soft-blue px-3.5 py-1 text-[14px] font-medium text-primary-blue"
                  >
                    {cond}
                  </span>
                ))}
              </div>
              <div className="mt-6">
                <Button onClick={() => openBooking({ specialty: detail.name })}>
                  Book {activeTab.label} Consult
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Linked Specialists */}
      {linkedDoctors.length > 0 && (
        <section className="mx-auto max-w-[1240px] px-4 py-14 md:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[26px] font-bold text-dark-text">
                {detail.name} Specialists
              </h2>
              <p className="mt-1 text-[15px] text-muted-text">
                Book directly with our {detail.name.toLowerCase()} team in {HOSPITAL_INFO.city}
              </p>
            </div>
            <Link
              href={`/doctors?specialty=${encodeURIComponent(detail.name)}`}
              className="text-[15px] font-semibold text-primary-blue hover:underline"
            >
              View all doctors
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {linkedDoctors.map((doc) => (
              <article
                key={doc.id}
                className="flex flex-col rounded-[14px] border border-border-subtle bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)]"
              >
                <div className="flex items-start gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[12px] bg-soft-blue">
                    <Image
                      src={doc.photo}
                      alt={doc.photoAlt}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <Link
                      href={`/doctors/${doc.id}`}
                      className="text-[17px] font-bold text-dark-text hover:text-primary-blue hover:underline"
                    >
                      {doc.name}
                    </Link>
                    <p className="mt-0.5 text-[14px] text-muted-text">{doc.role}</p>
                    <span className="mt-1 inline-flex items-center gap-1 text-[14px] font-medium text-dark-text">
                      <Star className="h-3.5 w-3.5 fill-warning text-warning" aria-hidden="true" />
                      {doc.rating.toFixed(1)} • {doc.experienceYears} yrs
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex gap-2.5">
                  <Link
                    href={`/doctors/${doc.id}`}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-[8px] border border-primary-blue text-[14px] font-semibold text-primary-blue hover:bg-soft-blue-subtle"
                  >
                    View Profile
                  </Link>
                  <Button
                    size="compact"
                    className="flex-1"
                    onClick={() =>
                      openBooking({
                        specialty: doc.specialty,
                        doctorName: doc.name,
                      })
                    }
                  >
                    Book
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 5. FAQs */}
      {detail.faqs.length > 0 && (
        <section className="mx-auto max-w-[820px] px-4 pb-16 pt-4 md:px-6">
          <h2 className="text-center text-[24px] font-bold text-dark-text sm:text-[28px]">
            Common questions
          </h2>
          <div className="mt-6 divide-y divide-border-subtle rounded-[14px] border border-border-subtle bg-white">
            {detail.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-[16px] font-semibold text-dark-text cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-primary-blue transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="px-5 pb-5 text-[15px] leading-[1.6] text-body-text">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
