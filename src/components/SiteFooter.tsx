'use client';

import React, { useState } from 'react';
import {
  ChevronDown,
  Globe,
  Mail,
  MapPin,
  Phone,
  Share2,
} from 'lucide-react';
import { HOSPITAL_INFO, SPECIALTIES } from '@/data/hospital';

interface SiteFooterProps {
  onOpenBooking: () => void;
  onNotice: (title: string, description: string) => void;
}

const LEGAL_LINKS = [
  'Privacy Policy',
  'Terms of Use',
  'Accessibility Statement',
  'Notice of Privacy Practices',
  'Nondiscrimination',
];

const MORE_LINKS = [
  { label: 'Vijay Nagar Main Campus', href: '#location' },
  { label: 'Find a Doctor', href: '#doctors' },
  { label: 'Cardiology Care', href: '#specialties' },
  { label: 'Orthopaedics & Joint Care', href: '#specialties' },
  { label: 'Paediatrics & Vaccinations', href: '#specialties' },
  { label: 'Preventive Health Packages', href: '#insurance' },
  { label: 'Cashless Insurance & TPAs', href: '#insurance' },
  { label: 'Pre-Visit Checklist', href: '#health-guides' },
];

export function SiteFooter({ onOpenBooking, onNotice }: SiteFooterProps) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div id="location" className="scroll-mt-36 md:scroll-mt-32">
      {/* Overlapping Pre-Footer CTA Card (Narayana Health inspired) */}
      <div className="relative z-10 mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8 -mb-16">
        <div className="rounded-[20px] border border-border-subtle bg-soft-blue p-7 shadow-[0_12px_32px_rgba(75,14,30,0.12)] sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="max-w-[18ch] text-[24px] font-bold leading-[1.2] tracking-[-0.02em] text-dark-text sm:text-[30px]">
              Looking for Expert Medical Care?
            </h2>

            <div className="max-w-[520px]">
              <p className="text-[15px] leading-[1.55] text-body-text">
                Your health matters. Find the right specialist, check cashless
                insurance, or book an outpatient slot in under a minute.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-primary-blue px-6 text-[15px] font-semibold text-white transition-colors hover:bg-primary-blue-hover cursor-pointer whitespace-nowrap"
                >
                  Book Appointment
                </button>
                <a
                  href="#doctors"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border-[1.5px] border-primary-blue bg-white px-6 text-[15px] font-semibold text-primary-blue transition-colors hover:bg-soft-teal whitespace-nowrap"
                >
                  Find a Doctor
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Deep Primary Footer */}
      <footer className="bg-primary-blue pt-28 pb-10 text-white">
        <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
            {/* 1. For Patients */}
            <div>
              <h3 className="text-[14px] font-semibold text-border-subtle">
                For Patients
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="text-left text-white/90 hover:text-white hover:underline cursor-pointer"
                  >
                    Book Appointment
                  </button>
                </li>
                <li>
                  <a href="#doctors" className="text-white/90 hover:text-white hover:underline">
                    Find a Doctor
                  </a>
                </li>
                <li>
                  <a href="#insurance" className="text-white/90 hover:text-white hover:underline">
                    Health Packages
                  </a>
                </li>
                <li>
                  <a href="#insurance" className="text-white/90 hover:text-white hover:underline">
                    Cashless Insurance
                  </a>
                </li>
              </ul>
            </div>

            {/* 2. Patients & Visitors */}
            <div>
              <h3 className="text-[14px] font-semibold text-border-subtle">
                Patients &amp; Visitors
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <a href="#health-guides" className="text-white/90 hover:text-white hover:underline">
                    Pre-Visit Checklist
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onNotice('Parking & Directions', HOSPITAL_INFO.parkingNote)
                    }
                    className="text-left text-white/90 hover:text-white hover:underline cursor-pointer"
                  >
                    Parking &amp; Directions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onNotice(
                        'OPD & Visiting Hours',
                        HOSPITAL_INFO.hours
                      )
                    }
                    className="text-left text-white/90 hover:text-white hover:underline cursor-pointer"
                  >
                    OPD &amp; Visiting Hours
                  </button>
                </li>
              </ul>
            </div>

            {/* 3. Centres of Excellence */}
            <div>
              <h3 className="text-[14px] font-semibold text-border-subtle">
                Centres of Excellence
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                {SPECIALTIES.slice(0, 5).map((spec) => (
                  <li key={spec.id}>
                    <a
                      href="#specialties"
                      className="text-white/90 hover:text-white hover:underline"
                    >
                      {spec.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#specialties"
                    className="font-semibold text-white underline underline-offset-2"
                  >
                    View All
                  </a>
                </li>
              </ul>
            </div>

            {/* 4. Health Library */}
            <div>
              <h3 className="text-[14px] font-semibold text-border-subtle">
                Health Library
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <a href="#search-directory" className="text-white/90 hover:text-white hover:underline">
                    Conditions A–Z
                  </a>
                </li>
                <li>
                  <a href="#health-guides" className="text-white/90 hover:text-white hover:underline">
                    Safety Standards
                  </a>
                </li>
                <li>
                  <a href="#health-guides" className="text-white/90 hover:text-white hover:underline">
                    Heart Warning Signs
                  </a>
                </li>
              </ul>
            </div>

            {/* 5. Hospital */}
            <div>
              <h3 className="text-[14px] font-semibold text-border-subtle">
                CityCare Hospital
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <a href="#trust" className="text-white/90 hover:text-white hover:underline">
                    Why Choose Us
                  </a>
                </li>
                <li>
                  <a href="#doctors" className="text-white/90 hover:text-white hover:underline">
                    Medical Leadership
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onNotice(
                        'NABH Accreditation',
                        'CityCare Hospital follows audited Indian patient safety, infection control, and clinical quality standards.'
                      )
                    }
                    className="text-left text-white/90 hover:text-white hover:underline cursor-pointer"
                  >
                    Accreditations
                  </button>
                </li>
              </ul>
            </div>

            {/* 6. Reach Us */}
            <div className="col-span-2 sm:col-span-1 lg:col-span-1">
              <h3 className="text-[14px] font-semibold text-border-subtle">
                Reach Us
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-white/90">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-border-subtle" aria-hidden="true" />
                  <span>
                    {HOSPITAL_INFO.streetAddress}, {HOSPITAL_INFO.city}{' '}
                    {HOSPITAL_INFO.postalCode}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-border-subtle" aria-hidden="true" />
                  <a
                    href={HOSPITAL_INFO.emergencyPhoneHref}
                    className="font-semibold text-white hover:underline whitespace-nowrap"
                  >
                    {HOSPITAL_INFO.emergencyPhoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-border-subtle" aria-hidden="true" />
                  <a
                    href={`mailto:${HOSPITAL_INFO.email}`}
                    className="break-words text-white/90 hover:text-white hover:underline"
                  >
                    {HOSPITAL_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Utility / Badges Row */}
          <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-[14px] text-white/90">
              <span className="rounded-full border border-white/25 px-3.5 py-1 font-medium">
                {HOSPITAL_INFO.accreditation}
              </span>
              <span className="rounded-full border border-white/25 px-3.5 py-1 font-medium">
                24/7 Emergency &amp; Pharmacy
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[14px] text-white/80">Connect with us</span>
              <button
                type="button"
                aria-label="Share CityCare Hospital website"
                onClick={() =>
                  onNotice(
                    'Share link copied',
                    'Share this page with family members who need directions or appointment details.'
                  )
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10 cursor-pointer"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={HOSPITAL_INFO.opdPhoneHref}
                aria-label="Call OPD desk"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#top"
                aria-label="Back to top"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Legal & Copyright Row */}
          <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-5 text-[14px] text-white/80 md:flex-row md:items-center md:justify-between">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {LEGAL_LINKS.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() =>
                      onNotice(
                        `${item} (v1 preview)`,
                        item === 'Accessibility Statement'
                          ? 'Built to WCAG 2.2 AA standards with keyboard navigation, visible focus rings, and 4.5:1+ contrast.'
                          : `Full ${item} documentation will be published with the multi-page site.`
                      )
                    }
                    className="hover:text-white hover:underline cursor-pointer"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
            <p className="whitespace-nowrap">
              © {new Date().getFullYear()} {HOSPITAL_INFO.name} | All Rights Reserved
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
