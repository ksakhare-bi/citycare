'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, MapPin, Phone, Siren } from 'lucide-react';
import { CAMPUSES } from '@/data/directory';
import { SPECIALTIES } from '@/data/hospital';
import { Breadcrumb } from './ui/Breadcrumb';
import { getButtonClasses } from './ui/Button';

const CITIES = Array.from(new Set(CAMPUSES.map((c) => c.city)));

export function HospitalsClient() {
  const [city, setCity] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [campusId, setCampusId] = useState('');

  const filtered = useMemo(() => {
    return CAMPUSES.filter((c) => {
      if (city && c.city !== city) return false;
      if (specialty && !c.specialties.includes(specialty)) return false;
      if (campusId && c.id !== campusId) return false;
      return true;
    });
  }, [city, specialty, campusId]);

  return (
    <div className="bg-white pb-16 pt-8">
      <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
        <Breadcrumb items={[{ label: 'Hospitals & Clinics' }]} />

        <h1 className="mt-4 text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-dark-text sm:text-[36px]">
          Hospitals &amp; Clinics
        </h1>
        <p className="mt-2 max-w-[60ch] text-[16px] text-muted-text">
          Find CityCare campuses, outpatient clinics, and diagnostic hubs across
          Indore and nearby regions.
        </p>

        {/* Top 3-Dropdown Filter Bar (Narayana Hospitals pattern) */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="min-w-0">
            <label htmlFor="hosp-city" className="mb-1 block text-[14px] font-medium text-dark-text">
              Location
            </label>
            <select
              id="hosp-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="min-h-[46px] w-full rounded-[8px] border-[1.5px] border-border-subtle bg-white px-3 text-[15px] text-dark-text focus:border-primary-teal focus:outline-none"
            >
              <option value="">All cities</option>
              {CITIES.map((ct) => (
                <option key={ct} value={ct}>
                  {ct}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label htmlFor="hosp-spec" className="mb-1 block text-[14px] font-medium text-dark-text">
              Specialities
            </label>
            <select
              id="hosp-spec"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="min-h-[46px] w-full rounded-[8px] border-[1.5px] border-border-subtle bg-white px-3 text-[15px] text-dark-text focus:border-primary-teal focus:outline-none"
            >
              <option value="">All specialities</option>
              {SPECIALTIES.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label htmlFor="hosp-campus" className="mb-1 block text-[14px] font-medium text-dark-text">
              Hospital / Clinic
            </label>
            <select
              id="hosp-campus"
              value={campusId}
              onChange={(e) => setCampusId(e.target.value)}
              className="min-h-[46px] w-full rounded-[8px] border-[1.5px] border-border-subtle bg-white px-3 text-[15px] text-dark-text focus:border-primary-teal focus:outline-none"
            >
              <option value="">All locations</option>
              {CAMPUSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name.replace('CityCare ', '')}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 3-Column Campus Cards (Narayana pattern) */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((campus) => (
            <article
              key={campus.id}
              className="flex h-full flex-col overflow-hidden rounded-[14px] border border-border-subtle bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-shadow hover:shadow-[0_6px_18px_rgba(15,23,42,0.1)]"
            >
              <div className="relative aspect-[16/10] w-full bg-soft-blue">
                <Image
                  src={campus.image}
                  alt={campus.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 390px"
                  className="object-cover"
                />
                {campus.emergency && (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-emergency px-3 py-1 text-[14px] font-semibold text-white">
                    <Siren className="h-3.5 w-3.5" aria-hidden="true" />
                    24/7 Emergency
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-[19px] font-bold leading-[1.3] text-dark-text">
                  {campus.name}
                </h2>
                <p className="mt-2 flex items-start gap-2 text-[14px] text-body-text">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-blue" aria-hidden="true" />
                  <span>{campus.address}</span>
                </p>
                <p className="mt-2 flex items-start gap-2 text-[14px] text-muted-text">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary-teal-text" aria-hidden="true" />
                  <span>{campus.hours}</span>
                </p>
                <p className="mt-2 flex-1 text-[14px] text-muted-text">
                  {campus.parking}
                </p>

                <div className="mt-5 flex items-center gap-2.5 pt-2">
                  <Link
                    href={`/doctors?campus=${encodeURIComponent(campus.id)}`}
                    className={getButtonClasses({
                      variant: 'primary',
                      size: 'compact',
                      className: 'flex-1',
                    })}
                  >
                    Find a Doctor
                  </Link>
                  <a
                    href={campus.phoneHref}
                    aria-label={`Call ${campus.name} at ${campus.phoneDisplay}`}
                    className={getButtonClasses({
                      variant: 'secondary',
                      size: 'compact',
                      className: 'px-3',
                    })}
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 rounded-[14px] border border-border-subtle bg-page-bg p-8 text-center">
            <p className="text-[16px] font-semibold text-dark-text">
              No centres match those filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setCity('');
                setSpecialty('');
                setCampusId('');
              }}
              className="mt-3 text-[15px] font-semibold text-primary-blue hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
