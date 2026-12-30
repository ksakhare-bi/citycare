'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Clock, FileCheck, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { PATIENT_FAQS } from '@/data/directory';
import { HOSPITAL_INFO } from '@/data/hospital';
import { Breadcrumb } from './ui/Breadcrumb';
import { Button, getButtonClasses } from './ui/Button';
import { useSiteShell } from './SiteShell';

export function PatientsClient() {
  const { openBooking, showNotice } = useSiteShell();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-white pb-16 pt-8">
      <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
        <Breadcrumb items={[{ label: 'Patients & Visitors' }]} />

        <h1 className="mt-4 text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-dark-text sm:text-[36px]">
          Patients &amp; Visitors Guide
        </h1>
        <p className="mt-2 max-w-[62ch] text-[16px] text-muted-text">
          Practical information to make your appointment, diagnostic test, or
          family visit at {HOSPITAL_INFO.name}, {HOSPITAL_INFO.city} calm and
          predictable.
        </p>

        {/* 3 Core Info Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <article className="rounded-[14px] border border-border-subtle bg-page-bg p-6">
            <FileCheck className="h-6 w-6 text-primary-blue" aria-hidden="true" />
            <h2 className="mt-3 text-[19px] font-bold text-dark-text">
              What to bring
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] text-body-text">
              <li>Government photo ID (Aadhaar, PAN, or Passport)</li>
              <li>Past prescriptions and current medicine list</li>
              <li>Previous lab reports, X-rays, or MRI/CT scans</li>
              <li>Health insurance e-card for cashless visits</li>
            </ul>
          </article>

          <article className="rounded-[14px] border border-border-subtle bg-page-bg p-6">
            <Clock className="h-6 w-6 text-primary-teal-text" aria-hidden="true" />
            <h2 className="mt-3 text-[19px] font-bold text-dark-text">
              Timings &amp; visiting hours
            </h2>
            <ul className="mt-3 space-y-2 text-[15px] text-body-text">
              <li>
                <strong className="text-dark-text">Emergency &amp; Pharmacy:</strong>{' '}
                Open 24/7
              </li>
              <li>
                <strong className="text-dark-text">OPD Consultations:</strong>{' '}
                Mon–Sat, 8:00 am – 8:00 pm
              </li>
              <li>
                <strong className="text-dark-text">Inpatient Visitors:</strong>{' '}
                11:00 am – 1:00 pm &amp; 5:00 pm – 7:00 pm
              </li>
            </ul>
          </article>

          <article className="rounded-[14px] border border-border-subtle bg-page-bg p-6">
            <MapPin className="h-6 w-6 text-primary-blue" aria-hidden="true" />
            <h2 className="mt-3 text-[19px] font-bold text-dark-text">
              Parking &amp; access
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-body-text">
              {HOSPITAL_INFO.parkingNote}
            </p>
            <div className="mt-4">
              <Link
                href="/hospitals"
                className="text-[15px] font-semibold text-primary-blue hover:underline"
              >
                View all campuses
              </Link>
            </div>
          </article>
        </div>

        {/* Patient Portal & Insurance Highlight Strip */}
        <section className="mt-10 grid grid-cols-1 gap-6 rounded-[16px] border border-border-subtle bg-soft-blue-subtle p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary-teal-text">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Patient convenience
            </div>
            <h2 className="mt-2 text-[22px] font-bold text-dark-text sm:text-[26px]">
              Need reports, cashless help, or a quick appointment?
            </h2>
            <p className="mt-2 text-[15px] text-body-text">
              Guest booking needs no login. Digital lab reports and billing
              history inside the patient portal will launch in the next release.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button onClick={() => openBooking()}>Book Appointment</Button>
            <button
              type="button"
              onClick={() =>
                showNotice(
                  'Patient portal preview',
                  'Online report downloads and billing will be enabled once backend auth is connected.'
                )
              }
              className={getButtonClasses({ variant: 'secondary' })}
            >
              Portal Preview
            </button>
          </div>
        </section>

        {/* FAQs */}
        <section className="mx-auto mt-14 max-w-[820px]">
          <h2 className="text-center text-[24px] font-bold text-dark-text sm:text-[28px]">
            Frequently asked questions
          </h2>
          <div className="mt-6 divide-y divide-border-subtle rounded-[14px] border border-border-subtle bg-white">
            {PATIENT_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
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

          <div className="mt-8 text-center">
            <a
              href={HOSPITAL_INFO.opdPhoneHref}
              className="inline-flex items-center gap-2 text-[16px] font-semibold text-primary-blue hover:underline"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Still have questions? Call {HOSPITAL_INFO.opdPhoneDisplay}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
