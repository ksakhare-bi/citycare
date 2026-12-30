'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Calendar, Search, Stethoscope } from 'lucide-react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { ALL_DOCTORS } from '@/data/directory';
import { SPECIALTIES, type Doctor } from '@/data/hospital';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDoctor: (doctor: Doctor) => void;
  onBookSpecialty: (specialty: string) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onSelectDoctor,
  onBookSpecialty,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();

  const matchedDoctors = useMemo(() => {
    if (!trimmed) return ALL_DOCTORS.slice(0, 4);
    const matchingSpecialtyNames = new Set(
      SPECIALTIES.filter(
        (s) =>
          s.name.toLowerCase().includes(trimmed) ||
          s.shortDescription.toLowerCase().includes(trimmed) ||
          s.commonConditions.some((c) => c.toLowerCase().includes(trimmed))
      ).map((s) => s.name)
    );
    return ALL_DOCTORS.filter(
      (d) =>
        d.name.toLowerCase().includes(trimmed) ||
        d.specialty.toLowerCase().includes(trimmed) ||
        d.expertise.some((e) => e.toLowerCase().includes(trimmed)) ||
        matchingSpecialtyNames.has(d.specialty) ||
        d.languages.some((l) => l.toLowerCase().includes(trimmed))
    );
  }, [trimmed]);

  const matchedSpecialties = useMemo(() => {
    if (!trimmed) return SPECIALTIES.slice(0, 4);
    return SPECIALTIES.filter(
      (s) =>
        s.name.toLowerCase().includes(trimmed) ||
        s.shortDescription.toLowerCase().includes(trimmed) ||
        s.commonConditions.some((c) => c.toLowerCase().includes(trimmed))
    );
  }, [trimmed]);

  const hasResults = matchedDoctors.length > 0 || matchedSpecialties.length > 0;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Search doctors and care"
      description="Search by doctor name, specialty, symptom, or spoken language."
      maxWidthClass="max-w-2xl"
    >
      <div>
        <label
          htmlFor="hospital-search-input"
          className="mb-1.5 block text-[14px] font-medium text-dark-text"
        >
          What can we help you find?
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-text"
            aria-hidden="true"
          />
          <input
            id="hospital-search-input"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try Cardiology, Dr. Meera, knee pain, Hindi"
            className="min-h-[48px] w-full rounded-[8px] border-[1.5px] border-border-subtle bg-white pl-11 pr-4 text-[16px] text-dark-text placeholder:text-muted-text focus:border-primary-teal focus:outline-none focus:ring-2 focus:ring-primary-teal/20"
          />
        </div>

        <div className="mt-5 space-y-5" aria-live="polite" aria-atomic="false">
          {matchedDoctors.length > 0 && (
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-[14px] font-semibold text-muted-text">
                  Doctors ({matchedDoctors.length})
                </h3>
                <Link
                  href="/doctors"
                  onClick={onClose}
                  className="text-[14px] font-semibold text-primary-blue hover:underline"
                >
                  View all
                </Link>
              </div>
              <ul className="mt-2 divide-y divide-border-subtle rounded-[12px] border border-border-subtle">
                {matchedDoctors.map((doc) => (
                  <li key={doc.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectDoctor(doc);
                      }}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-soft-blue-subtle cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[15px] font-semibold text-dark-text">
                          {doc.name}
                        </p>
                        <p className="text-[14px] text-muted-text">
                          {doc.specialty} | Speaks {doc.languages.join(', ')}
                        </p>
                      </div>
                      <span className="shrink-0 text-[14px] font-semibold text-primary-blue">
                        View
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {matchedSpecialties.length > 0 && (
            <div>
              <h3 className="text-[14px] font-semibold text-muted-text">
                Specialties &amp; conditions ({matchedSpecialties.length})
              </h3>
              <ul className="mt-2 divide-y divide-border-subtle rounded-[12px] border border-border-subtle">
                {matchedSpecialties.map((spec) => (
                  <li key={spec.id}>
                    <div className="flex w-full items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-soft-blue-subtle">
                      <Link
                        href={`/specialities/${spec.id}`}
                        onClick={onClose}
                        className="flex min-w-0 flex-1 items-start gap-3"
                      >
                        <Stethoscope
                          className="mt-1 h-4 w-4 shrink-0 text-primary-teal-text"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-[15px] font-semibold text-dark-text">
                            {spec.name}
                          </p>
                          <p className="text-[14px] text-muted-text">
                            {spec.commonConditions.join(', ')}
                          </p>
                        </div>
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onBookSpecialty(spec.name);
                        }}
                        className="inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold text-primary-blue hover:underline cursor-pointer"
                      >
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        Book
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!hasResults && (
            <div className="rounded-[12px] border border-border-subtle bg-page-bg p-6 text-center">
              <p className="text-[16px] font-semibold text-dark-text">
                No matches for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-[14px] text-muted-text">
                Try searching a common concern like fever, knee pain, heart
                check-up, or clear the search to browse all departments.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Button variant="secondary" onClick={() => setQuery('')}>
                  Clear search
                </Button>
                <Link
                  href="/doctors"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-primary-blue px-5 text-[15px] font-semibold text-white hover:bg-primary-blue-hover"
                >
                  Browse doctors
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
