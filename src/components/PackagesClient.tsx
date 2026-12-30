'use client';

import React from 'react';
import Image from 'next/image';
import { Check, Clock, ShieldCheck } from 'lucide-react';
import { CASHLESS_STEPS, DETAILED_PACKAGES } from '@/data/directory';
import { CASHLESS_PARTNERS, HOSPITAL_INFO } from '@/data/hospital';
import { Breadcrumb } from './ui/Breadcrumb';
import { Button } from './ui/Button';
import { useSiteShell } from './SiteShell';

export function PackagesClient() {
  const { openBooking, showNotice } = useSiteShell();

  return (
    <div className="bg-white pb-16 pt-8">
      <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
        <Breadcrumb items={[{ label: 'Health Packages & Insurance' }]} />

        <h1 className="mt-4 text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-dark-text sm:text-[36px]">
          Preventive Health Check-up Packages
        </h1>
        <p className="mt-2 max-w-[64ch] text-[16px] text-muted-text">
          Compare transparent package pricing and included lab panels without
          creating an account. Book directly as a guest and pay at the hospital
          desk.
        </p>

        {/* Detailed 2×2 Package Cards (Public — no OTP login gate) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {DETAILED_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="flex flex-col overflow-hidden rounded-[16px] border border-border-subtle bg-white shadow-[0_2px_10px_rgba(15,23,42,0.06)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="relative min-h-[200px] bg-soft-blue sm:col-span-5">
                  <Image
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, 280px"
                    className="object-cover"
                  />
                </div>

                <div className="p-5 sm:col-span-7">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-[20px] font-bold leading-[1.25] text-dark-text">
                      {pkg.title}
                    </h2>
                    <span className="shrink-0 rounded-full bg-soft-blue px-3 py-1 text-[16px] font-bold text-primary-blue">
                      {pkg.priceLabel}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] text-body-text">
                    {pkg.idealFor}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-[14px] text-muted-text">
                    <Clock className="h-4 w-4 shrink-0 text-primary-teal-text" aria-hidden="true" />
                    <span>
                      {pkg.fasting} • {pkg.reportTime}
                    </span>
                  </p>
                </div>
              </div>

              <div className="grid flex-1 grid-cols-1 gap-4 border-t border-border-subtle bg-page-bg p-5 sm:grid-cols-3">
                {pkg.categories.map((cat) => (
                  <div key={cat.name}>
                    <h3 className="text-[14px] font-semibold text-dark-text">
                      {cat.name}
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-[14px] text-body-text">
                      {cat.tests.map((t) => (
                        <li key={t} className="flex items-start gap-1.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle p-4 px-5">
                <span className="text-[14px] text-muted-text">
                  No login required • {pkg.specialty}
                </span>
                <Button
                  size="compact"
                  onClick={() => openBooking({ specialty: pkg.specialty })}
                >
                  Book Package
                </Button>
              </div>
            </article>
          ))}
        </div>

        {/* Cashless Insurance & 4-Step Guide */}
        <section
          id="cashless-insurance"
          className="mt-16 scroll-mt-36 rounded-[18px] border border-border-subtle bg-soft-blue-subtle p-6 sm:p-10 md:scroll-mt-32"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary-teal-text">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                40+ Cashless TPA &amp; Insurers
              </span>
              <h2 className="mt-2 text-[26px] font-bold text-dark-text sm:text-[30px]">
                How cashless admission works
              </h2>
              <p className="mt-1 max-w-[58ch] text-[15px] text-body-text">
                Our dedicated TPA helpdesk in {HOSPITAL_INFO.city} guides you
                through pre-authorization and discharge billing clearly.
              </p>
            </div>
            <Button
              variant="secondary"
              onClick={() =>
                showNotice(
                  'Cashless coverage check',
                  `Call our TPA desk at ${HOSPITAL_INFO.opdPhoneDisplay} with your policy e-card before admission.`
                )
              }
            >
              Call Insurance Desk
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CASHLESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[14px] border border-border-subtle bg-white p-5"
              >
                <p className="text-[14px] font-bold text-primary-blue">
                  Step {item.step}
                </p>
                <h3 className="mt-1.5 text-[17px] font-bold text-dark-text">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-body-text">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <h3 className="mt-8 text-[16px] font-semibold text-dark-text">
            Major insurers &amp; TPAs accepted
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CASHLESS_PARTNERS.map((partner) => (
              <li
                key={partner}
                className="rounded-[10px] border border-border-subtle bg-white px-4 py-3 text-center text-[14px] font-medium text-dark-text"
              >
                {partner}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
