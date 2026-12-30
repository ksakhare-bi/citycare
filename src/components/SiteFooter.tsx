'use client';

import React, { useState } from 'react';
import Link from 'next/link';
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
  { label: 'Find a Doctor', href: '/doctors' },
  { label: 'Hospitals & Clinics', href: '/hospitals' },
  { label: 'Cardiology Care', href: '/specialities/cardiology' },
  { label: 'Orthopaedics & Joint Care', href: '/specialities/orthopaedics' },
  { label: 'Paediatrics & Vaccinations', href: '/specialities/paediatrics' },
  { label: 'Health Packages', href: '/packages' },
  { label: 'Patients & Visitors Guide', href: '/patients' },
  { label: 'Contact Us', href: '/contact' },
];

export function SiteFooter({ onOpenBooking, onNotice }: SiteFooterProps) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div id="location" className="scroll-mt-36 md:scroll-mt-32">
      {/* Overlapping Pre-Footer CTA Card */}
      <div className="relative z-10 mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8 -mb-16">
        <div className="rounded-[20px] border border-border-subtle bg-soft-blue p-7 shadow-[0_12px_32px_rgba(15,23,42,0.12)] sm:p-10">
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
                <Link
                  href="/doctors"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border-[1.5px] border-primary-blue bg-white px-6 text-[15px] font-semibold text-primary-blue transition-colors hover:bg-soft-teal whitespace-nowrap"
                >
                  Find a Doctor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Deep Primary Footer */}
      <footer className="bg-primary-blue pt-28 pb-10 text-white">
        <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[0.9fr_1fr_1.1fr_0.9fr_0.9fr_1.45fr]">
            {/* 1. For Patients */}
            <div>
              <h3 className="text-[14px] font-semibold text-white/80">
                For Patients
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="text-left text-white/95 hover:text-white hover:underline cursor-pointer"
                  >
                    Book Appointment
                  </button>
                </li>
                <li>
                  <Link href="/doctors" className="text-white/95 hover:text-white hover:underline">
                    Find a Doctor
                  </Link>
                </li>
                <li>
                  <Link href="/packages" className="text-white/95 hover:text-white hover:underline">
                    Health Packages
                  </Link>
                </li>
                <li>
                  <Link href="/packages#cashless-insurance" className="text-white/95 hover:text-white hover:underline">
                    Cashless Insurance
                  </Link>
                </li>
              </ul>
            </div>

            {/* 2. Patients & Visitors */}
            <div>
              <h3 className="text-[14px] font-semibold text-white/80">
                Patients &amp; Visitors
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <Link href="/patients" className="text-white/95 hover:text-white hover:underline">
                    Patient &amp; Visitor Guide
                  </Link>
                </li>
                <li>
                  <Link href="/hospitals" className="text-white/95 hover:text-white hover:underline">
                    Hospitals &amp; Clinics
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-white/95 hover:text-white hover:underline">
                    Directions &amp; Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* 3. Centres of Excellence */}
            <div>
              <h3 className="text-[14px] font-semibold text-white/80">
                Centres of Excellence
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                {SPECIALTIES.slice(0, 5).map((spec) => (
                  <li key={spec.id}>
                    <Link
                      href={`/specialities/${spec.id}`}
                      className="text-white/95 hover:text-white hover:underline"
                    >
                      {spec.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/specialities"
                    className="font-semibold text-white underline underline-offset-2"
                  >
                    View All
                  </Link>
                </li>
              </ul>
            </div>

            {/* 4. Health Library */}
            <div>
              <h3 className="text-[14px] font-semibold text-white/80">
                Health Library
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <Link href="/#search-directory" className="text-white/95 hover:text-white hover:underline">
                    Conditions A–Z
                  </Link>
                </li>
                <li>
                  <Link href="/patients" className="text-white/95 hover:text-white hover:underline">
                    FAQs &amp; Pre-Visit
                  </Link>
                </li>
                <li>
                  <Link href="/specialities/cardiology" className="text-white/95 hover:text-white hover:underline">
                    Heart Care Guide
                  </Link>
                </li>
              </ul>
            </div>

            {/* 5. Hospital */}
            <div>
              <h3 className="text-[14px] font-semibold text-white/80">
                CityCare Hospital
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <Link href="/about" className="text-white/95 hover:text-white hover:underline">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-white/95 hover:text-white hover:underline">
                    Accreditations
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-white/95 hover:text-white hover:underline">
                    Feedback &amp; Enquiries
                  </Link>
                </li>
              </ul>
            </div>

            {/* 6. Reach Us */}
            <div className="col-span-2 min-w-0 sm:col-span-1 lg:col-span-1">
              <h3 className="text-[14px] font-semibold text-white/80">
                Reach Us
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-white/95">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
                  <span>
                    {HOSPITAL_INFO.streetAddress}, {HOSPITAL_INFO.city}{' '}
                    {HOSPITAL_INFO.postalCode}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
                  <a
                    href={HOSPITAL_INFO.emergencyPhoneHref}
                    className="font-semibold text-white hover:underline whitespace-nowrap"
                  >
                    {HOSPITAL_INFO.emergencyPhoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
                  <a
                    href={`mailto:${HOSPITAL_INFO.email}`}
                    className="min-w-0 break-all text-white/95 hover:text-white hover:underline sm:break-words"
                  >
                    {HOSPITAL_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Utility / Badges Row */}
          <div className="mt-10 flex flex-col gap-4 border-t border-white/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-[14px] text-white/95">
              <span className="rounded-full border border-white/30 px-3.5 py-1 font-medium">
                {HOSPITAL_INFO.accreditation}
              </span>
              <span className="rounded-full border border-white/30 px-3.5 py-1 font-medium">
                24/7 Emergency &amp; Pharmacy
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[14px] text-white/85">Connect with us</span>
              <button
                type="button"
                aria-label="Share CityCare Hospital website"
                onClick={() =>
                  onNotice(
                    'Share link copied',
                    'Share this page with family members who need directions or appointment details.'
                  )
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10 cursor-pointer"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={HOSPITAL_INFO.opdPhoneHref}
                aria-label="Call OPD desk"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/"
                aria-label="Back to homepage"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Legal & Copyright Row */}
          <div className="mt-6 flex flex-col gap-3 border-t border-white/20 pt-5 text-[14px] text-white/85 md:flex-row md:items-center md:justify-between">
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
                          : `Full ${item} documentation will be published before production launch.`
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
              © {new Date().getFullYear()} {HOSPITAL_INFO.name}, {HOSPITAL_INFO.city} | All Rights Reserved
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}