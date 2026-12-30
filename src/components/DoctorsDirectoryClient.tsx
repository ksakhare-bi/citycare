'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Search, Star } from 'lucide-react';
import { ALL_DOCTORS, CAMPUSES } from '@/data/directory';
import { HOSPITAL_INFO, SPECIALTIES } from '@/data/hospital';
import { Breadcrumb } from './ui/Breadcrumb';
import { Button, getButtonClasses } from './ui/Button';
import { useSiteShell } from './SiteShell';

const ALL_LANGUAGES = Array.from(
  new Set(ALL_DOCTORS.flatMap((doc) => doc.languages))
).sort();

export function DoctorsDirectoryClient({
  initialSpecialty = '',
  initialCampus = '',
}: {
  initialSpecialty?: string;
  initialCampus?: string;
}) {
  const { openBooking } = useSiteShell();

  const [selectedSpecialty, setSelectedSpecialty] = useState(initialSpecialty);
  const [selectedCampus, setSelectedCampus] = useState(initialCampus);
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [query, setQuery] = useState('');

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_DOCTORS.filter((doc) => {
      if (selectedSpecialty && doc.specialty !== selectedSpecialty) return false;
      if (selectedCampus && !doc.campusIds.includes(selectedCampus)) return false;
      if (selectedLanguage && !doc.languages.includes(selectedLanguage)) return false;
      if (!q) return true;
      return (
        doc.name.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q) ||
        doc.expertise.some((e) => e.toLowerCase().includes(q)) ||
        doc.credentials.toLowerCase().includes(q)
      );
    });
  }, [selectedSpecialty, selectedCampus, selectedLanguage, query]);

  const clearFilters = () => {
    setSelectedSpecialty('');
    setSelectedCampus('');
    setSelectedLanguage('');
    setQuery('');
  };

  return (
    <div className="bg-white pb-16 pt-8">
      <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: 'Find a Doctor', href: '/doctors' },
            { label: `Doctors in ${HOSPITAL_INFO.city}` },
          ]}
        />

        <h1 className="mt-4 text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-dark-text sm:text-[36px]">
          Find a doctor in {HOSPITAL_INFO.city}
        </h1>
        <p className="mt-2 max-w-[60ch] text-[16px] text-muted-text">
          Filter by speciality, campus, or spoken language to book an outpatient
          consultation with our experienced specialists.
        </p>

        {/* Circular photographic specialty quick-filter chips (Narayana pattern) */}
        <div
          className="mt-8 flex items-start gap-4 overflow-x-auto pb-3"
          role="group"
          aria-label="Filter doctors by specialty"
        >
          <button
            type="button"
            onClick={() => setSelectedSpecialty('')}
            aria-pressed={selectedSpecialty === ''}
            className="flex w-[88px] shrink-0 flex-col items-center gap-2 text-center cursor-pointer"
          >
            <span
              className={`flex h-[68px] w-[68px] items-center justify-center rounded-full border-2 text-[14px] font-semibold transition-colors ${
                selectedSpecialty === ''
                  ? 'border-primary-blue bg-soft-blue text-primary-blue'
                  : 'border-border-subtle bg-page-bg text-body-text hover:border-primary-blue'
              }`}
            >
              All
            </span>
            <span
              className={`text-[14px] leading-[1.25] ${
                selectedSpecialty === ''
                  ? 'font-semibold text-primary-blue'
                  : 'text-body-text'
              }`}
            >
              All ({ALL_DOCTORS.length})
            </span>
          </button>

          {SPECIALTIES.map((spec) => {
            const active = selectedSpecialty === spec.name;
            return (
              <button
                key={spec.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedSpecialty(active ? '' : spec.name)}
                className="flex w-[92px] shrink-0 flex-col items-center gap-2 text-center cursor-pointer"
              >
                <span
                  className={`relative h-[68px] w-[68px] overflow-hidden rounded-full border-2 transition-colors ${
                    active
                      ? 'border-primary-blue ring-2 ring-primary-blue/25'
                      : 'border-border-subtle hover:border-primary-blue'
                  }`}
                >
                  <Image
                    src={spec.image}
                    alt=""
                    fill
                    sizes="68px"
                    className="object-cover object-top"
                  />
                </span>
                <span
                  className={`text-[14px] leading-[1.25] ${
                    active ? 'font-semibold text-primary-blue' : 'text-body-text'
                  }`}
                >
                  {spec.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Top Horizontal Filter Bar */}
        <div className="mt-6 rounded-[14px] border border-border-subtle bg-page-bg p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-3">
              <label
                htmlFor="filter-campus"
                className="mb-1 block text-[14px] font-medium text-dark-text"
              >
                Hospital / Clinic
              </label>
              <select
                id="filter-campus"
                value={selectedCampus}
                onChange={(e) => setSelectedCampus(e.target.value)}
                className="min-h-[46px] w-full rounded-[8px] border-[1.5px] border-border-subtle bg-white px-3 text-[15px] text-dark-text focus:border-primary-teal focus:outline-none"
              >
                <option value="">All campuses</option>
                {CAMPUSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name.replace('CityCare ', '')}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0 md:col-span-2">
              <label
                htmlFor="filter-language"
                className="mb-1 block text-[14px] font-medium text-dark-text"
              >
                Language
              </label>
              <select
                id="filter-language"
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="min-h-[46px] w-full rounded-[8px] border-[1.5px] border-border-subtle bg-white px-3 text-[15px] text-dark-text focus:border-primary-teal focus:outline-none"
              >
                <option value="">Any language</option>
                {ALL_LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0 md:col-span-5">
              <label
                htmlFor="filter-query"
                className="mb-1 block text-[14px] font-medium text-dark-text"
              >
                Search by name or condition
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-text"
                  aria-hidden="true"
                />
                <input
                  id="filter-query"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Dr. Kulkarni, knee pain, asthma"
                  className="min-h-[46px] w-full rounded-[8px] border-[1.5px] border-border-subtle bg-white pl-9 pr-3 text-[15px] text-dark-text focus:border-primary-teal focus:outline-none"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <Button
                variant="secondary"
                onClick={clearFilters}
                className="w-full min-h-[46px]"
              >
                Clear filters
              </Button>
            </div>
          </div>
        </div>

        {/* Results indicator */}
        <p className="mt-6 text-[15px] text-muted-text" aria-live="polite">
          Showing <strong className="text-dark-text">{filteredDoctors.length}</strong> of{' '}
          {ALL_DOCTORS.length} specialists
        </p>

        {/* 3-Column Doctor Directory Grid (Narayana card anatomy + CityCare ratings/languages) */}
        {filteredDoctors.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredDoctors.map((doc) => (
              <article
                key={doc.id}
                className="flex h-full flex-col rounded-[14px] border border-border-subtle bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-shadow hover:shadow-[0_6px_18px_rgba(15,23,42,0.1)]"
              >
                <div className="flex items-start gap-4">
                  <Link
                    href={`/doctors/${doc.id}`}
                    className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[12px] bg-soft-blue"
                  >
                    <Image
                      src={doc.photo}
                      alt={doc.photoAlt}
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/doctors/${doc.id}`}
                      className="text-[18px] font-bold leading-[1.3] text-dark-text hover:text-primary-blue hover:underline"
                    >
                      {doc.name}
                    </Link>
                    <p className="mt-0.5 text-[14px] font-medium text-primary-teal-text">
                      {doc.specialty}
                    </p>
                    <p className="mt-1 text-[14px] text-muted-text">
                      {doc.role}
                    </p>
                    <div className="mt-1.5 inline-flex items-center gap-1 text-[14px] font-medium text-dark-text">
                      <Star
                        className="h-3.5 w-3.5 fill-warning text-warning"
                        aria-hidden="true"
                      />
                      <span>
                        {doc.rating.toFixed(1)} ({doc.experienceYears} yrs)
                      </span>
                    </div>
                  </div>
                </div>

                <dl className="mt-4 flex-1 space-y-2.5 border-t border-border-subtle pt-4 text-[14px]">
                  <div>
                    <dt className="font-semibold text-muted-text">Qualifications</dt>
                    <dd className="text-dark-text">{doc.credentials}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-muted-text">Areas of expertise</dt>
                    <dd className="text-body-text">{doc.expertise.join(' | ')}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-muted-text">Languages &amp; location</dt>
                    <dd className="text-body-text">
                      {doc.languages.join(', ')} — {doc.location}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-center gap-2.5 pt-2">
                  <Button
                    size="compact"
                    onClick={() =>
                      openBooking({
                        specialty: doc.specialty,
                        doctorName: doc.name,
                      })
                    }
                    className="flex-1"
                  >
                    {doc.onlineAvailable ? 'Book Appointment' : 'Request Callback'}
                  </Button>
                  <a
                    href={HOSPITAL_INFO.opdPhoneHref}
                    aria-label={`Call OPD desk to book with ${doc.name}`}
                    className={getButtonClasses({
                      variant: 'secondary',
                      size: 'compact',
                      className: 'px-3',
                    })}
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <Link
                  href={`/doctors/${doc.id}`}
                  className="mt-2.5 text-center text-[14px] font-semibold text-primary-blue hover:underline"
                >
                  View full profile
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-[14px] border border-border-subtle bg-page-bg p-10 text-center">
            <h2 className="text-[20px] font-semibold text-dark-text">
              No doctors match your current filters
            </h2>
            <p className="mt-2 text-[15px] text-muted-text">
              Clear your filters or explore all specialities to find the right
              specialist in {HOSPITAL_INFO.city}.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Button onClick={clearFilters}>Show all doctors</Button>
              <Link
                href="/specialities"
                className={getButtonClasses({ variant: 'secondary' })}
              >
                Browse specialities
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
