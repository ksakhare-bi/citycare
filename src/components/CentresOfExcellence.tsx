'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  Brain,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  HeartPulse,
  Phone,
  Shield,
  Siren,
  Stethoscope,
} from 'lucide-react';
import {
  HOSPITAL_INFO,
  SPECIALTIES,
  type Specialty,
} from '@/data/hospital';

interface CentresOfExcellenceProps {
  onBookSpecialty: (specialty: string) => void;
}

function SpecialtyIcon({
  icon,
  className = 'h-5 w-5',
}: {
  icon: Specialty['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'heart':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'bone':
      return <Bone className={className} aria-hidden="true" />;
    case 'baby':
      return <Baby className={className} aria-hidden="true" />;
    case 'brain':
      return <Brain className={className} aria-hidden="true" />;
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'siren':
      return <Siren className={className} aria-hidden="true" />;
    case 'stethoscope':
    default:
      return <Stethoscope className={className} aria-hidden="true" />;
  }
}

function getImageObjectPosition(imagePath: string): string {
  if (imagePath.includes('doctor-paediatrics')) {
    return 'object-[center_18%]';
  }
  if (imagePath.includes('hero-care')) {
    return 'object-[center_32%]';
  }
  return 'object-[center_62%]';
}

export function CentresOfExcellence({
  onBookSpecialty,
}: CentresOfExcellenceProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SPECIALTIES[activeIndex];
  const isEmergency = active.id === 'emergency';

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? SPECIALTIES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === SPECIALTIES.length - 1 ? 0 : prev + 1
    );
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % SPECIALTIES.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + SPECIALTIES.length) % SPECIALTIES.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = SPECIALTIES.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      const targetTab = document.getElementById(
        `coe-tab-${SPECIALTIES[nextIndex].id}`
      );
      targetTab?.focus();
    }
  };

  return (
    <section
      id="specialties"
      aria-labelledby="coe-heading"
      className="scroll-mt-36 bg-white py-12 md:scroll-mt-32 md:py-14"
    >
      <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="coe-heading"
            className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-dark-text sm:text-[32px]"
          >
            Centres of Excellence
          </h2>
          <p className="mt-1.5 text-[16px] text-muted-text">
            Trusted multi-specialty care for 28+ years
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch lg:gap-5">
          {/* Department Selector — Horizontal pill bar on mobile, compact vertical list on desktop */}
          <div className="flex flex-col rounded-[16px] border border-border-subtle bg-page-bg p-2 sm:p-3.5 lg:col-span-4 lg:justify-between lg:p-3">
            <div
              role="tablist"
              aria-label="Select a Centre of Excellence"
              className="flex gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden lg:flex-1 lg:flex-col lg:justify-between lg:gap-1 lg:overflow-visible"
            >
              {SPECIALTIES.map((spec, idx) => {
                const isSelected = idx === activeIndex;
                const isSpecEmergency = spec.id === 'emergency';

                return (
                  <button
                    key={spec.id}
                    id={`coe-tab-${spec.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`coe-panel-${spec.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`group flex shrink-0 items-center justify-between gap-2.5 rounded-[10px] px-3 py-2 text-left transition-all cursor-pointer lg:w-full lg:px-3 lg:py-2 ${
                      isSelected
                        ? isSpecEmergency
                          ? 'bg-emergency text-white shadow-[0_4px_12px_rgba(220,38,38,0.22)]'
                          : 'bg-primary-blue text-white shadow-[0_4px_12px_rgba(75,14,30,0.18)]'
                        : isSpecEmergency
                          ? 'bg-white/70 text-emergency hover:bg-emergency/10 lg:bg-transparent'
                          : 'bg-white/70 text-dark-text/80 hover:bg-soft-blue hover:text-dark-text lg:bg-transparent'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] transition-colors ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : isSpecEmergency
                              ? 'bg-emergency/10 text-emergency'
                              : 'bg-soft-blue text-primary-blue group-hover:bg-white'
                        }`}
                      >
                        <SpecialtyIcon icon={spec.icon} className="h-4 w-4" />
                      </span>
                      <span className="whitespace-nowrap text-[14px] font-semibold leading-tight lg:truncate">
                        {spec.name}
                      </span>
                    </span>

                    <ChevronRight
                      className={`hidden h-4 w-4 shrink-0 transition-transform lg:block ${
                        isSelected
                          ? 'translate-x-0.5 text-white/90'
                          : 'text-muted-text/50 group-hover:translate-x-0.5 group-hover:text-dark-text'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Desktop department counter & quick step controls */}
            <div className="mt-2.5 hidden items-center justify-between border-t border-border-subtle pt-2.5 lg:flex">
              <p className="text-[13px] font-medium text-muted-text">
                {activeIndex + 1} of {SPECIALTIES.length} departments
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous specialty"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-border-subtle bg-white text-dark-text transition-colors hover:border-primary-blue hover:bg-soft-blue cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next specialty"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-border-subtle bg-white text-dark-text transition-colors hover:border-primary-blue hover:bg-soft-blue cursor-pointer"
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Showcase Card — Compact unobstructed image on top, clean info card below */}
          <article
            id={`coe-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`coe-tab-${active.id}`}
            aria-live="polite"
            className="flex flex-col overflow-hidden rounded-[16px] border border-border-subtle bg-white shadow-[0_8px_28px_rgba(75,14,30,0.08)] lg:col-span-8"
          >
            {/* Unobstructed clinical photography */}
            <div className="relative h-[210px] w-full overflow-hidden bg-soft-blue sm:h-[260px] lg:h-[300px]">
              <Image
                key={active.id}
                src={active.image}
                alt={active.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 800px"
                className={`object-cover transition-opacity duration-300 ${getImageObjectPosition(active.image)}`}
              />
            </div>

            {/* Dedicated text card positioned cleanly below the image */}
            <div className="flex flex-1 flex-col justify-between gap-3.5 p-4 sm:px-6 sm:py-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex items-start gap-3">
                    <div className="min-w-0">
                      <p
                        className={`text-[13px] font-semibold ${
                          isEmergency
                            ? 'text-emergency'
                            : 'text-primary-teal-text'
                        }`}
                      >
                        {active.name}
                      </p>
                      <h3 className="text-[18px] font-bold leading-[1.25] text-dark-text sm:text-[20px]">
                        {active.annualStat}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-2 max-w-[60ch] text-[14.5px] leading-[1.55] text-body-text">
                    {active.shortDescription}
                  </p>
                </div>

                {/* Primary CTA */}
                <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:pt-0.5">
                  <Link
                    href={`/specialities/${active.id}`}
                    className="inline-flex min-h-[42px] w-full items-center justify-center rounded-[10px] border-[1.5px] border-primary-blue bg-white px-4 text-[14px] font-semibold text-primary-blue transition-colors hover:bg-soft-blue-subtle sm:w-auto whitespace-nowrap"
                  >
                    Explore Details
                  </Link>
                  {isEmergency ? (
                    <a
                      href={HOSPITAL_INFO.emergencyPhoneHref}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[10px] bg-emergency px-5 text-[14px] font-semibold text-white transition-colors hover:bg-emergency-hover sm:w-auto whitespace-nowrap"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Call {HOSPITAL_INFO.emergencyPhoneDisplay}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onBookSpecialty(active.name)}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[10px] bg-primary-blue px-5 text-[14px] font-semibold text-white transition-colors hover:bg-primary-blue-hover cursor-pointer sm:w-auto whitespace-nowrap"
                    >
                      <span>Book in {active.name}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Meta & common conditions bar */}
              <div className="flex flex-col gap-2.5 border-t border-border-subtle pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13.5px] text-muted-text">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays
                      className={`h-4 w-4 shrink-0 ${
                        isEmergency ? 'text-emergency' : 'text-primary-blue'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{active.opdDays}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock
                      className={`h-4 w-4 shrink-0 ${
                        isEmergency ? 'text-emergency' : 'text-primary-blue'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{active.waitEstimate}</span>
                  </span>
                </div>

                {active.commonConditions.length > 0 && (
                  <ul
                    className="flex flex-wrap gap-1.5"
                    aria-label={`Common conditions treated in ${active.name}`}
                  >
                    {active.commonConditions.slice(0, 3).map((condition) => (
                      <li
                        key={condition}
                        className={`rounded-full px-2.5 py-0.5 text-[12.5px] font-medium ${
                          isEmergency
                            ? 'bg-emergency/10 text-emergency'
                            : 'bg-soft-blue text-dark-text'
                        }`}
                      >
                        {condition}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
