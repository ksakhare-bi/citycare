'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Award,
  ChevronRight,
  Clock,
  FlaskConical,
  Languages,
  Phone,
  ShieldCheck,
  Siren,
  Star,
} from 'lucide-react';
import {
  FEATURED_DOCTORS,
  HEALTH_PACKAGES,
  HOSPITAL_INFO,
  LEADERSHIP_QUOTE,
  type Doctor,
} from '@/data/hospital';
import { Button } from './ui/Button';
import { Toast, type ToastMessage } from './ui/Toast';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { MobileActionBar } from './MobileActionBar';
import { SearchModal } from './SearchModal';
import { BookingModal } from './BookingModal';
import { DoctorProfileModal } from './DoctorProfileModal';
import { SearchDirectorySection } from './SearchDirectorySection';
import { CentresOfExcellence } from './CentresOfExcellence';
import { WhyChooseBento } from './WhyChooseBento';
import { ExcellenceCarousel } from './ExcellenceCarousel';
import { HeroVideoBackground } from './HeroVideoBackground';

export function LandingPageClient() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState<{
    specialty?: string;
    doctorName?: string;
  }>({});
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showNotice = (
    title: string,
    description?: string,
    tone: 'info' | 'success' = 'info'
  ) => {
    setToast({ id: Date.now(), title, description, tone });
  };

  const openBooking = (preset?: { specialty?: string; doctorName?: string }) => {
    setBookingPreset(preset ?? {});
    setBookingOpen(true);
  };

  return (
    <div id="top" className="min-h-screen w-full overflow-x-clip bg-white text-body-text">
      {/* HEADER — untouched */}
      <SiteHeader
        onOpenSearch={() => setSearchOpen(true)}
        onOpenBooking={openBooking}
        onNotice={(title, description) => showNotice(title, description, 'info')}
      />

      <main id="main-content">
        {/* HERO — untouched */}
        <section
          aria-labelledby="hero-heading"
          className="relative w-full bg-dark-text"
        >
          <div className="relative flex min-h-[calc(100svh-97px)] flex-col justify-between overflow-hidden lg:min-h-[calc(100svh-114px)]">
            <HeroVideoBackground
              videoSrc={HOSPITAL_INFO.heroVideoSrc || undefined}
              posterSrc="/images/hero-banner.jpg"
              posterAlt="CityCare Hospital doctors consulting inside a calm modern hospital atrium"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#0d1924]/65 via-[#12202c]/65 to-[#0d1924]/65"
            />

            <div className="relative z-10 mx-auto flex w-full max-w-[920px] flex-1 flex-col items-center justify-center px-5 py-12 text-center sm:px-6 md:py-16">
              <h1
                id="hero-heading"
                className="mx-auto max-w-[24ch] text-balance text-[34px] font-bold leading-[1.14] tracking-[-0.025em] text-white sm:text-[46px] lg:text-[56px]"
              >
                Trusted doctors,
                <br className="hidden sm:inline" /> Ready when you need us
              </h1>

              <p className="mx-auto mt-5 max-w-[50ch] text-balance text-[16px] leading-[1.6] text-white/90 sm:text-[18px]">
                Experienced specialists, 24/7 emergency response, and cashless
                insurance support under one roof in Indore.
              </p>

              <div className="mt-8 flex w-full max-w-[460px] flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] bg-white px-7 text-[16px] font-semibold text-primary-blue shadow-[0_6px_20px_rgba(15,23,42,0.25)] transition-colors hover:bg-soft-blue cursor-pointer whitespace-nowrap sm:min-w-[205px]"
                >
                  Book Appointment
                </button>

                <a
                  href={HOSPITAL_INFO.emergencyPhoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-white/40 bg-white/10 px-6 text-[16px] font-semibold text-white backdrop-blur-[2px] transition-colors hover:bg-white/20 whitespace-nowrap sm:min-w-[215px]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call 24/7 Emergency</span>
                </a>
              </div>

              <ul
                aria-label="Hospital accreditations and key assurances"
                className="mx-auto mt-10 grid w-full max-w-[420px] grid-cols-2 gap-x-4 gap-y-3 text-left text-[14px] font-semibold text-white/90 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-8 sm:text-[15px]"
              >
                <li className="inline-flex items-center justify-center gap-2">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-border-subtle" aria-hidden="true" />
                  <span className="whitespace-nowrap">NABH Accredited</span>
                </li>
                <li className="inline-flex items-center justify-center gap-2">
                  <FlaskConical className="h-5 w-5 shrink-0 text-border-subtle" aria-hidden="true" />
                  <span className="whitespace-nowrap">NABL Certified Lab</span>
                </li>
                <li className="inline-flex items-center justify-center gap-2">
                  <Award className="h-5 w-5 shrink-0 text-border-subtle" aria-hidden="true" />
                  <span className="whitespace-nowrap">40+ Cashless TPAs</span>
                </li>
                <li className="inline-flex items-center justify-center gap-2">
                  <Siren className="h-5 w-5 shrink-0 text-border-subtle" aria-hidden="true" />
                  <span className="whitespace-nowrap">24/7 Trauma Care</span>
                </li>
              </ul>
            </div>

            <div className="relative z-20 mx-auto w-full max-w-[920px] px-4 pb-20 sm:px-6 md:pb-8 lg:pb-10">
              <nav
                aria-label="Quick patient actions"
                className="overflow-hidden rounded-[14px] border border-border-subtle bg-white shadow-[0_16px_40px_rgba(15,23,42,0.22)]"
              >
                <div className="grid grid-cols-2 divide-x divide-y divide-border-subtle md:grid-cols-4 md:divide-y-0">
                  <Link
                    href="/doctors"
                    className="group flex min-h-[58px] items-center justify-center gap-1.5 px-4 py-3 text-[15px] font-semibold text-primary-blue transition-colors hover:bg-soft-blue-subtle whitespace-nowrap"
                  >
                    <span>Find a Doctor</span>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-primary-blue/70 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="group flex min-h-[58px] w-full items-center justify-center gap-1.5 px-4 py-3 text-[15px] font-semibold text-primary-blue transition-colors hover:bg-soft-blue-subtle cursor-pointer whitespace-nowrap"
                  >
                    <span>Book Appointment</span>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-primary-blue/70 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <Link
                    href="/packages"
                    className="group flex min-h-[58px] items-center justify-center gap-1.5 px-4 py-3 text-[15px] font-semibold text-primary-blue transition-colors hover:bg-soft-blue-subtle whitespace-nowrap"
                  >
                    <span>Health Packages</span>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-primary-blue/70 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href="/specialities"
                    className="group flex min-h-[58px] items-center justify-center gap-1.5 px-4 py-3 text-[15px] font-semibold text-primary-blue transition-colors hover:bg-soft-blue-subtle whitespace-nowrap"
                  >
                    <span>Services</span>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-primary-blue/70 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </nav>
            </div>
          </div>
        </section>
        
        {/* NARAYANA SECTION 2 — Search + Popular Pills + A–Z Browser */}
        <SearchDirectorySection
          onOpenSearch={() => setSearchOpen(true)}
          onBookSpecialty={(spec) => openBooking({ specialty: spec })}
        />

        {/* NARAYANA SECTION 3 — Centres of Excellence (asymmetric split panel) */}
        <CentresOfExcellence
          onBookSpecialty={(spec) => openBooking({ specialty: spec })}
        />

        {/* NARAYANA SECTION 4 — Recommended Health Packages (+ Cashless TPAs) */}
        <section
          id="insurance"
          aria-labelledby="packages-heading"
          className="scroll-mt-36 bg-white py-14 shadow-[0_8px_24px_-18px_rgba(75,14,30,0.2)] md:scroll-mt-32 md:py-16"
        >
          <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
            <div className="text-center">
              <h2
                id="packages-heading"
                className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-dark-text sm:text-[32px]"
              >
                Recommended Health Packages
              </h2>
              <p className="mt-2 text-[16px] text-muted-text">
                Designed by doctors for preventive care
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HEALTH_PACKAGES.map((pkg) => (
                <article
                  key={pkg.id}
                  className="group flex h-full flex-col"
                >
                  <Link
                    href="/packages"
                    className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-soft-blue"
                  >
                    <Image
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, 390px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <h3 className="mt-4 text-[19px] font-bold leading-[1.3] text-dark-text">
                    <Link href="/packages" className="hover:text-primary-blue hover:underline">
                      {pkg.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 flex-1 text-[15px] leading-[1.55] text-body-text">
                    {pkg.summary}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2 text-[14px]">
                    <span className="font-semibold text-primary-teal-text">
                      {pkg.priceLabel} • {pkg.highlights}
                    </span>
                    <button
                      type="button"
                      onClick={() => openBooking({ specialty: pkg.specialty })}
                      className="font-semibold text-primary-blue underline underline-offset-4 hover:text-primary-blue-hover cursor-pointer whitespace-nowrap"
                    >
                      Book Now
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/packages"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-primary-blue px-6 text-[15px] font-semibold text-white transition-colors hover:bg-primary-blue-hover whitespace-nowrap"
              >
                View All Packages
              </Link>
              <Link
                href="/packages#cashless-insurance"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border-[1.5px] border-primary-blue bg-white px-6 text-[15px] font-semibold text-primary-blue transition-colors hover:bg-soft-blue-subtle whitespace-nowrap"
              >
                Check Cashless Insurance
              </Link>
            </div>
          </div>
        </section>

        {/* NARAYANA SECTION 5 — Why Choose CityCare? (4×2 Staggered Bento Grid) */}
        <WhyChooseBento />

        {/* NARAYANA SECTION 6 — Leadership Quote / Vision Band */}
        <section
          aria-labelledby="leadership-quote-heading"
          className="overflow-hidden bg-gradient-to-r from-soft-blue via-soft-teal to-page-bg"
        >
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-end gap-8 px-4 pt-12 md:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pt-14">
            <div className="pb-6 lg:col-span-7 lg:pb-14">
              <blockquote
                id="leadership-quote-heading"
                className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-dark-text sm:text-[36px]"
              >
                &ldquo;{LEADERSHIP_QUOTE.quote}&rdquo;
              </blockquote>
              <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.65] text-body-text">
                {LEADERSHIP_QUOTE.body}
              </p>
              <p className="mt-6 text-[15px] text-muted-text">
                {LEADERSHIP_QUOTE.signOff}
              </p>
              <p className="mt-1 text-[20px] font-bold text-primary-blue">
                {LEADERSHIP_QUOTE.name}
              </p>
              <p className="text-[14px] text-muted-text">
                {LEADERSHIP_QUOTE.role}
              </p>
            </div>

            <div className="relative mx-auto aspect-[4/4] w-full max-w-[380px] overflow-hidden rounded-t-[20px] lg:col-span-5 lg:max-w-[420px]">
              <Image
                src={LEADERSHIP_QUOTE.photo}
                alt={LEADERSHIP_QUOTE.photoAlt}
                fill
                sizes="(max-width: 1023px) 380px, 420px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </section>

        {/* Featured Specialists (serves Header & Hero "Find a Doctor" anchor cleanly) */}
        <section
          id="doctors"
          aria-labelledby="doctors-heading"
          className="scroll-mt-36 border-b border-border-subtle bg-white py-14 md:scroll-mt-32 md:py-16"
        >
          <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
            <div className="text-center">
              <h2
                id="doctors-heading"
                className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-dark-text sm:text-[32px]"
              >
                Meet our featured specialists
              </h2>
              <p className="mt-2 text-[16px] text-muted-text">
                Check qualifications, spoken languages, and next available OPD slots
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {FEATURED_DOCTORS.map((doctor) => (
                <article
                  key={doctor.id}
                  className="flex h-full flex-col overflow-hidden rounded-[14px] border border-border-subtle bg-white shadow-[0_1px_3px_rgba(75,14,30,0.08)] transition-shadow hover:shadow-[0_4px_12px_rgba(75,14,30,0.12)]"
                >
                  <div className="relative aspect-[4/3] w-full bg-soft-blue">
                    <Link href={`/doctors/${doctor.id}`} className="block h-full w-full">
                      <Image
                        src={doctor.photo}
                        alt={doctor.photoAlt}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 390px"
                        className="object-cover object-top"
                      />
                    </Link>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-[18px] font-semibold leading-[1.35] text-dark-text">
                          <Link
                            href={`/doctors/${doctor.id}`}
                            className="hover:text-primary-blue hover:underline"
                          >
                            {doctor.name}
                          </Link>
                        </h3>
                        <p className="mt-0.5 text-[15px] font-medium text-primary-teal-text">
                          {doctor.specialty}
                        </p>
                      </div>
                      <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-soft-blue px-2.5 py-1 text-[14px] font-medium text-dark-text">
                        <Star
                          className="h-3.5 w-3.5 fill-warning text-warning"
                          aria-hidden="true"
                        />
                        <span>{doctor.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <p className="mt-2 text-[14px] text-muted-text">
                      {doctor.credentials}
                    </p>

                    <dl className="mt-4 space-y-1.5 border-t border-border-subtle pt-3 text-[14px] text-body-text">
                      <div className="flex items-center gap-2">
                        <Languages
                          className="h-4 w-4 shrink-0 text-primary-blue"
                          aria-hidden="true"
                        />
                        <dt className="sr-only">Languages</dt>
                        <dd>{doctor.languages.join(', ')}</dd>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock
                          className="h-4 w-4 shrink-0 text-primary-blue"
                          aria-hidden="true"
                        />
                        <dt className="sr-only">Next available slot</dt>
                        <dd>Next slot: {doctor.nextAvailable}</dd>
                      </div>
                    </dl>

                    <div className="mt-5 grid grid-cols-2 gap-2.5 pt-2">
                      <Link
                        href={`/doctors/${doctor.id}`}
                        className="inline-flex min-h-[44px] md:min-h-[40px] w-full items-center justify-center rounded-[8px] border-[1.5px] border-primary-blue bg-white px-3 text-[15px] font-semibold text-primary-blue transition-colors hover:bg-soft-blue-subtle whitespace-nowrap"
                      >
                        View Profile
                      </Link>
                      <Button
                        size="compact"
                        onClick={() =>
                          openBooking({
                            specialty: doctor.specialty,
                            doctorName: doctor.name,
                          })
                        }
                        className="w-full px-3"
                      >
                        Book Visit
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-9 text-center">
              <Link
                href="/doctors"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border-[1.5px] border-primary-blue bg-white px-6 text-[15px] font-semibold text-primary-blue transition-colors hover:bg-soft-blue-subtle"
              >
                View All Specialists
              </Link>
            </div>
          </div>
        </section>

        {/* NARAYANA SECTION 7 — Excellence at Every Step (3-card spotlight carousel) */}
        <ExcellenceCarousel
          onOpenNotice={(title, description) =>
            showNotice(title, description, 'info')
          }
        />
      </main>

      {/* NARAYANA SECTION 9 — Overlapping CTA Card + 6-Col Deep Footer + Expandable Bar */}
      <SiteFooter
        onOpenBooking={() => openBooking()}
        onNotice={(title, description) => showNotice(title, description, 'info')}
      />

      <MobileActionBar onOpenBooking={() => openBooking()} />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectDoctor={(doc) => setSelectedDoctor(doc)}
        onBookSpecialty={(spec) => openBooking({ specialty: spec })}
      />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialSpecialty={bookingPreset.specialty}
        initialDoctorName={bookingPreset.doctorName}
        onConfirmed={(refId, spec) =>
          showNotice(
            `Booking request sent (${refId})`,
            `Our OPD desk will call to confirm your ${spec} slot.`,
            'success'
          )
        }
      />

      <DoctorProfileModal
        doctor={selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
        onBookDoctor={(doc) =>
          openBooking({ specialty: doc.specialty, doctorName: doc.name })
        }
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
