'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  Clock,
  GraduationCap,
  Languages,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { ALL_DOCTORS, CAMPUSES, type DirectoryDoctor } from '@/data/directory';
import { HOSPITAL_INFO } from '@/data/hospital';
import { Breadcrumb } from './ui/Breadcrumb';
import { Button } from './ui/Button';
import { useSiteShell } from './SiteShell';

export function DoctorProfileClient({ doctor }: { doctor: DirectoryDoctor }) {
  const { openBooking, showNotice } = useSiteShell();

  const doctorCampuses = CAMPUSES.filter((c) => doctor.campusIds.includes(c.id));
  const [selectedCampusId, setSelectedCampusId] = useState(
    doctorCampuses[0]?.id ?? 'vijay-nagar'
  );

  // Enquiry form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [queryText, setQueryText] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const relatedDoctors = ALL_DOCTORS.filter(
    (d) => d.specialty === doctor.specialty && d.id !== doctor.id
  );

  const handleEnquirySubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!fullName.trim() || phone.replace(/\D/g, '').length < 10 || !email.includes('@')) {
      setError('Enter your name, a valid email address, and a 10-digit mobile number.');
      return;
    }
    if (!consent) {
      setError('Please accept the privacy consent checkbox to submit your enquiry.');
      return;
    }
    setError('');
    setSubmitted(true);
    showNotice(
      `Enquiry sent for ${doctor.name}`,
      'Our OPD team will reach out during clinic hours (demo preview).',
      'success'
    );
  };

  return (
    <div className="bg-white pb-16 pt-8">
      <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: 'Find a Doctor', href: '/doctors' },
            { label: doctor.name },
          ]}
        />

        {/* 2-Column Split Profile Header (Narayana pattern + CityCare trust metrics) */}
        <section className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-4">
            <div className="relative aspect-square w-full overflow-hidden rounded-[16px] bg-soft-blue shadow-[0_4px_16px_rgba(15,23,42,0.08)]">
              <Image
                src={doctor.photo}
                alt={doctor.photoAlt}
                fill
                priority
                sizes="(max-width: 767px) 100vw, 380px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-8">
            <p className="text-[15px] font-semibold text-primary-teal-text">
              {doctor.specialty}
            </p>
            <h1 className="mt-1 text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-dark-text sm:text-[36px]">
              {doctor.name}
            </h1>
            <p className="mt-1 text-[16px] text-muted-text">{doctor.role}</p>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-[14px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-soft-blue px-3 py-1 font-semibold text-dark-text">
                <Star className="h-4 w-4 fill-warning text-warning" aria-hidden="true" />
                {doctor.rating.toFixed(1)} ({doctor.reviewCount} reviews)
              </span>
              <span className="rounded-full bg-page-bg px-3 py-1 font-medium text-body-text border border-border-subtle">
                {doctor.experienceYears} years experience
              </span>
            </div>

            <p className="mt-5 max-w-[62ch] text-[16px] leading-[1.6] text-body-text">
              {doctor.bio}
            </p>

            <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-border-subtle pt-5 text-[15px] sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <GraduationCap className="mt-1 h-4 w-4 shrink-0 text-primary-blue" aria-hidden="true" />
                <div>
                  <dt className="text-[14px] font-semibold text-muted-text">Qualifications</dt>
                  <dd className="text-dark-text">{doctor.credentials}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Languages className="mt-1 h-4 w-4 shrink-0 text-primary-blue" aria-hidden="true" />
                <div>
                  <dt className="text-[14px] font-semibold text-muted-text">Languages</dt>
                  <dd className="text-dark-text">{doctor.languages.join(', ')}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-primary-blue" aria-hidden="true" />
                <div>
                  <dt className="text-[14px] font-semibold text-muted-text">OPD timings</dt>
                  <dd className="text-dark-text">
                    {doctor.opdTimings} ({doctor.nextAvailable})
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-primary-teal-text" aria-hidden="true" />
                <div>
                  <dt className="text-[14px] font-semibold text-muted-text">Insurance</dt>
                  <dd className="text-dark-text">{doctor.insuranceAccepted}</dd>
                </div>
              </div>
            </dl>

            {/* Campus radio selector (Narayana profile pattern) */}
            <fieldset className="mt-6">
              <legend className="text-[14px] font-semibold text-dark-text">
                Select Hospital / Clinic
              </legend>
              <div className="mt-2.5 flex flex-wrap gap-3">
                {doctorCampuses.map((campus) => (
                  <label
                    key={campus.id}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-[10px] border px-4 py-2.5 text-[14px] font-medium transition-colors ${
                      selectedCampusId === campus.id
                        ? 'border-primary-blue bg-soft-blue-subtle text-primary-blue'
                        : 'border-border-subtle bg-white text-body-text hover:bg-page-bg'
                    }`}
                  >
                    <input
                      type="radio"
                      name="doctor-campus"
                      value={campus.id}
                      checked={selectedCampusId === campus.id}
                      onChange={() => setSelectedCampusId(campus.id)}
                      className="accent-primary-blue"
                    />
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{campus.name.replace('CityCare ', '')}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Primary CTA row */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button
                onClick={() =>
                  openBooking({
                    specialty: doctor.specialty,
                    doctorName: doctor.name,
                  })
                }
              >
                Book Appointment with {doctor.name.split(' ').slice(0, 2).join(' ')}
              </Button>
              <a
                href={HOSPITAL_INFO.opdPhoneHref}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-primary-blue hover:underline"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Or call {HOSPITAL_INFO.opdPhoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Soft Pale-Blue Treatments & Education Box (Narayana pattern) */}
        <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-[16px] bg-soft-blue-subtle border border-border-subtle p-6">
            <h2 className="text-[20px] font-bold text-dark-text">
              Treatments &amp; Areas of Expertise
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-[15px] text-body-text sm:grid-cols-2">
              {[...doctor.treatments, ...doctor.expertise].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-blue" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[16px] bg-page-bg border border-border-subtle p-6">
            <h2 className="text-[20px] font-bold text-dark-text">
              Education &amp; Training
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px] text-body-text">
              {doctor.education.map((edu) => (
                <li key={edu} className="flex items-start gap-2">
                  <GraduationCap className="mt-1 h-4 w-4 shrink-0 text-primary-blue" aria-hidden="true" />
                  <span>{edu}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bordered 2-Column Make an Enquiry Form (Narayana pattern) */}
        <section
          aria-labelledby="enquiry-heading"
          className="mt-12 overflow-hidden rounded-[16px] border border-border-subtle bg-white shadow-[0_2px_10px_rgba(15,23,42,0.06)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative min-h-[260px] bg-soft-blue lg:col-span-5">
              <Image
                src="/images/hero-care.jpg"
                alt="CityCare Hospital doctor helping a patient and family"
                fill
                sizes="(max-width: 1023px) 100vw, 480px"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 lg:col-span-7">
              <h2
                id="enquiry-heading"
                className="text-[22px] font-bold text-dark-text"
              >
                Make an Enquiry
              </h2>
              <p className="mt-1 text-[14px] text-muted-text">
                Ask about consultation timings, reports to bring, or cashless
                coverage for {doctor.name}.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-[12px] border border-success/25 bg-success-bg p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                    <div>
                      <p className="text-[16px] font-semibold text-dark-text">
                        Thank you, {fullName}
                      </p>
                      <p className="mt-1 text-[14px] text-body-text">
                        Your enquiry for {doctor.name} has been recorded (v1 demo).
                        For urgent needs, call {HOSPITAL_INFO.emergencyPhoneDisplay}.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} noValidate className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enq-name" className="mb-1 block text-[14px] font-medium text-dark-text">
                        Full Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        required
                        aria-required="true"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="min-h-[44px] w-full rounded-[8px] border-[1.5px] border-border-subtle px-3 text-[15px] focus:border-primary-teal focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="enq-email" className="mb-1 block text-[14px] font-medium text-dark-text">
                        Email ID <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        required
                        aria-required="true"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="min-h-[44px] w-full rounded-[8px] border-[1.5px] border-border-subtle px-3 text-[15px] focus:border-primary-teal focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enq-phone" className="mb-1 block text-[14px] font-medium text-dark-text">
                        Mobile Number (+91) <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        required
                        aria-required="true"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98200 12345"
                        className="min-h-[44px] w-full rounded-[8px] border-[1.5px] border-border-subtle px-3 text-[15px] focus:border-primary-teal focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="enq-doc" className="mb-1 block text-[14px] font-medium text-dark-text">
                        Doctor
                      </label>
                      <input
                        id="enq-doc"
                        type="text"
                        readOnly
                        value={doctor.name}
                        className="min-h-[44px] w-full rounded-[8px] border-[1.5px] border-border-subtle bg-page-bg px-3 text-[15px] text-muted-text"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enq-query" className="mb-1 block text-[14px] font-medium text-dark-text">
                      Your Query
                    </label>
                    <textarea
                      id="enq-query"
                      rows={3}
                      value={queryText}
                      onChange={(e) => setQueryText(e.target.value)}
                      placeholder="Briefly describe your question (avoid sharing sensitive medical history)."
                      className="w-full rounded-[8px] border-[1.5px] border-border-subtle p-3 text-[15px] focus:border-primary-teal focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-[14px] text-body-text">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-primary-blue"
                    />
                    <span>
                      I agree to be contacted by CityCare Hospital regarding this
                      enquiry in line with the privacy policy.
                    </span>
                  </label>

                  {error && (
                    <p role="alert" className="text-[14px] font-medium text-emergency">
                      {error}
                    </p>
                  )}

                  <Button type="submit">Submit Enquiry</Button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Related Specialists */}
        {relatedDoctors.length > 0 && (
          <section className="mt-12">
            <h2 className="text-[22px] font-bold text-dark-text">
              Other {doctor.specialty} specialists
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedDoctors.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/doctors/${rel.id}`}
                  className="flex items-center gap-4 rounded-[12px] border border-border-subtle bg-white p-4 hover:border-primary-blue hover:shadow-[0_4px_12px_rgba(15,23,42,0.08)]"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[10px] bg-soft-blue">
                    <Image
                      src={rel.photo}
                      alt={rel.photoAlt}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-[16px] font-semibold text-dark-text">
                      {rel.name}
                    </p>
                    <p className="text-[14px] text-muted-text">
                      {rel.experienceYears} yrs experience
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
