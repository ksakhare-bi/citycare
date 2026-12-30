'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EXCELLENCE_SLIDES } from '@/data/hospital';

const SLIDE_ROUTES: Record<string, string> = {
  'pre-visit-checklist': '/patients',
  'quality-safety': '/about',
  'cashless-admission': '/packages#cashless-insurance',
  'heart-awareness': '/specialities/cardiology',
};

interface ExcellenceCarouselProps {
  onOpenNotice: (title: string, description: string) => void;
}

export function ExcellenceCarousel({
  onOpenNotice,
}: ExcellenceCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(1);
  const count = EXCELLENCE_SLIDES.length;

  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;

  const slots = [
    { slide: EXCELLENCE_SLIDES[prevIndex], index: prevIndex, active: false },
    { slide: EXCELLENCE_SLIDES[activeIndex], index: activeIndex, active: true },
    { slide: EXCELLENCE_SLIDES[nextIndex], index: nextIndex, active: false },
  ];

  return (
    <section
      id="health-guides"
      aria-labelledby="excellence-heading"
      className="scroll-mt-36 bg-white py-14 md:scroll-mt-32 md:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="excellence-heading"
            className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-dark-text sm:text-[32px]"
          >
            Excellence at every step
          </h2>
          <p className="mx-auto mt-2 max-w-[60ch] text-[16px] text-muted-text">
            From audited safety standards to plain-language patient guides, we
            strengthen care through clear systems and continuous learning.
          </p>
        </div>

        {/* 3-Card Spotlight Carousel matching Narayana Health */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          {slots.map(({ slide, index, active }) => (
            <article
              key={slide.id}
              className={`relative overflow-hidden rounded-[18px] transition-all duration-300 ${
                active
                  ? 'min-h-[340px] md:col-span-6 md:min-h-[380px] shadow-[0_16px_36px_rgba(75,14,30,0.18)]'
                  : 'hidden md:block md:col-span-3 md:min-h-[300px] opacity-90'
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                sizes={active ? '(max-width: 767px) 100vw, 600px' : '300px'}
                className="object-cover object-[50%_20%]"
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 ${
                  active
                    ? 'bg-gradient-to-t from-[#1f070e]/90 via-[#1f070e]/35 to-transparent'
                    : 'bg-gradient-to-t from-[#1f070e]/85 via-[#1f070e]/50 to-[#1f070e]/25'
                }`}
              />

              <div className="relative z-10 flex h-full min-h-[inherit] flex-col justify-end p-6 text-white">
                <p className="text-[14px] font-medium text-white/90">
                  {slide.category}
                </p>
                <h3
                  className={`mt-1 font-bold leading-[1.25] text-white ${
                    active ? 'text-[24px]' : 'text-[18px]'
                  }`}
                >
                  {slide.title}
                </h3>
                {active && (
                  <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.5] text-white/95">
                    {slide.summary}
                  </p>
                )}

                <div className="mt-3">
                  {active ? (
                    SLIDE_ROUTES[slide.id] ? (
                      <Link
                        href={SLIDE_ROUTES[slide.id]}
                        className="text-[15px] font-semibold text-white underline underline-offset-4 hover:text-border-subtle"
                      >
                        Know More
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenNotice(
                            slide.title,
                            `${slide.summary} Reviewed by ${slide.reviewedBy}.`
                          )
                        }
                        className="text-[15px] font-semibold text-white underline underline-offset-4 hover:text-border-subtle cursor-pointer"
                      >
                        Know More
                      </button>
                    )
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="text-[14px] font-semibold text-white underline underline-offset-4 hover:text-border-subtle cursor-pointer"
                    >
                      View slide
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Centered Carousel Controls: < [dots] > */}
        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveIndex(prevIndex)}
            aria-label="Previous highlight"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-white text-dark-text hover:bg-soft-blue cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            className="flex items-center gap-2 rounded-full bg-soft-blue px-3.5 py-2"
            role="tablist"
            aria-label="Excellence slides"
          >
            {EXCELLENCE_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Go to ${slide.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-6 bg-primary-blue'
                    : 'w-2.5 bg-primary-blue/30 hover:bg-primary-blue/55'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex(nextIndex)}
            aria-label="Next highlight"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-white text-dark-text hover:bg-soft-blue cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
