'use client';

import React, { useMemo, useState } from 'react';
import { Calendar, Search, Stethoscope } from 'lucide-react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { FEATURED_DOCTORS, SPECIALTIES, type Doctor } from '@/data/hospital';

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
    if (!trimmed) return FEATURED_DOCTORS;
    const matchingSpecialtyNames = new Set(
      SPECIALTIES.filter(
        (s) =>
          s.name.toLowerCase().includes(trimmed) ||
          s.shortDescription.toLowerCase().includes(trimmed) ||
          s.commonConditions.some((c) => c.toLowerCase().includes(trimmed))
      ).map((s) => s.name)
    );
    return FEATURED_DOCTORS.filter(
      (d) =>
        d.name.toLowerCase().includes(trimmed) ||
        d.specialty.toLowerCase().includes(trimmed) ||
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
      maxWidthClass="max-w-xl"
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
            placeholder="Try Cardiology, Dr. Ananya, knee pain, Marathi"
            className="min-h-[48px] w-full rounded-[8px] border-[1.5px] border-border-subtle bg-white pl-11 pr-4 text-[16px] text-dark-text placeholder:text-muted-text focus:border-primary-teal focus:outline-none focus:ring-2 focus:ring-primary-teal/20"
          />
        </div>

        <div
          className="mt-5 space-y-5"
          aria-live="polite"
          aria-atomic="false"
        >
          {matchedDoctors.length > 0 && (
            <div>
              <h3 className="text-[14px] font-semibold text-muted-text">
                Doctors ({matchedDoctors.length})
              </h3>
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
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onBookSpecialty(spec.name);
                      }}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-soft-blue-subtle cursor-pointer"
                    >
                      <div className="flex min-w-0 items-start gap-3">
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
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold text-primary-blue">
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        Book
                      </span>
                    </button>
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
                <Button
                  onClick={() => {
                    onClose();
                    onBookSpecialty('General Medicine');
                  }}
                >
                  Book General Medicine
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
