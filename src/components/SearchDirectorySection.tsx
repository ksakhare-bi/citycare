'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { AZ_CONDITIONS, POPULAR_SEARCHES, SPECIALTIES } from '@/data/hospital';

const SPECIALTY_SLUG_BY_NAME = new Map(
  SPECIALTIES.map((spec) => [spec.name, spec.id])
);

interface SearchDirectorySectionProps {
  onOpenSearch: () => void;
  onBookSpecialty: (specialty: string) => void;
}

const LETTERS = Array.from(
  new Set(AZ_CONDITIONS.map((item) => item.letter))
).sort();

export function SearchDirectorySection({
  onOpenSearch,
  onBookSpecialty,
}: SearchDirectorySectionProps) {
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

  const filteredByLetter = useMemo(() => {
    if (!selectedLetter) return [];
    return AZ_CONDITIONS.filter((item) => item.letter === selectedLetter);
  }, [selectedLetter]);

  return (
    <section
      id="search-directory"
      aria-labelledby="search-dir-heading"
      className="scroll-mt-36 bg-white py-14 md:scroll-mt-32 md:py-16"
    >
      <div className="mx-auto max-w-[980px] px-4 md:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="search-dir-heading"
            className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-dark-text sm:text-[32px]"
          >
            Search by Speciality, Condition or Treatment
          </h2>
          <p className="mt-2 text-[16px] text-muted-text">
            Find the right care for your concern
          </p>
        </div>

        {/* Rounded Search Trigger */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="mt-8 flex min-h-[54px] w-full items-center gap-3 rounded-[12px] border-[1.5px] border-border-subtle bg-white px-4 text-left text-[15px] text-muted-text shadow-[0_1px_3px_rgba(75,14,30,0.05)] transition-colors hover:border-primary-blue cursor-pointer sm:px-5 sm:text-[16px]"
        >
          <Search
            className="h-5 w-5 shrink-0 text-primary-blue"
            aria-hidden="true"
          />
          <span className="truncate">
            Search for doctors, treatments, conditions or spoken languages
          </span>
        </button>

        {/* Popular Search Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <span className="text-[14px] text-muted-text">
            What people are searching for:
          </span>
          {POPULAR_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={onOpenSearch}
              className="rounded-[8px] bg-soft-blue px-3 py-1.5 text-[14px] font-semibold uppercase tracking-[0.02em] text-dark-text transition-colors hover:bg-soft-blue-subtle cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        {/* A–Z Browse Card (Narayana Health inspired) */}
        <div className="mt-6 rounded-[14px] border border-border-subtle bg-white p-5 sm:p-6">
          <h3 className="text-[16px] font-semibold text-dark-text">
            You can also find treatments &amp; conditions by first letter
          </h3>

          <div
            className="mt-4 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter conditions by first letter"
          >
            {LETTERS.map((letter) => {
              const active = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    setSelectedLetter(active ? null : letter)
                  }
                  className={`flex h-10 w-10 items-center justify-center rounded-[8px] border text-[15px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-primary-blue bg-primary-blue text-white'
                      : 'border-border-subtle bg-white text-dark-text hover:border-primary-blue hover:bg-soft-blue-subtle'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>

          {selectedLetter && (
            <div
              className="mt-5 border-t border-border-subtle pt-4"
              aria-live="polite"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[14px] font-semibold text-muted-text">
                  Starting with &ldquo;{selectedLetter}&rdquo; ({filteredByLetter.length})
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedLetter(null)}
                  className="text-[14px] font-medium text-primary-blue hover:underline cursor-pointer"
                >
                  Clear
                </button>
              </div>

              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {filteredByLetter.map((item) => {
                  const slug = SPECIALTY_SLUG_BY_NAME.get(item.specialty);
                  if (slug) {
                    return (
                      <li key={`${item.letter}-${item.term}`}>
                        <Link
                          href={`/specialities/${slug}`}
                          className="flex w-full items-center justify-between gap-3 rounded-[10px] border border-border-subtle bg-page-bg px-4 py-3 text-left transition-colors hover:border-primary-blue hover:bg-soft-blue-subtle"
                        >
                          <div>
                            <span className="block text-[15px] font-semibold text-dark-text">
                              {item.term}
                            </span>
                            <span className="block text-[14px] text-muted-text">
                              {item.specialty}
                            </span>
                          </div>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-primary-blue"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  }
                  return (
                    <li key={`${item.letter}-${item.term}`}>
                      <button
                        type="button"
                        onClick={() => onBookSpecialty(item.specialty)}
                        className="flex w-full items-center justify-between gap-3 rounded-[10px] border border-border-subtle bg-page-bg px-4 py-3 text-left transition-colors hover:border-primary-blue hover:bg-soft-blue-subtle cursor-pointer"
                      >
                        <div>
                          <span className="block text-[15px] font-semibold text-dark-text">
                            {item.term}
                          </span>
                          <span className="block text-[14px] text-muted-text">
                            {item.specialty}
                          </span>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-primary-blue"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
