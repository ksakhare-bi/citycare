import React from 'react';
import { WHY_CHOOSE_CARDS, type BentoItem } from '@/data/hospital';

function getToneClasses(tone: BentoItem['tone']): string {
  switch (tone) {
    case 'primary':
      return 'bg-primary-blue text-white';
    case 'charcoal':
      return 'bg-[#1f1f1f] text-white';
    case 'crimson':
      return 'bg-emergency text-white';
    case 'blush':
      return 'bg-soft-blue text-dark-text border border-border-subtle';
    case 'soft':
      return 'bg-soft-teal text-dark-text border border-border-subtle';
    case 'white':
    default:
      return 'bg-white text-dark-text border border-border-subtle shadow-[0_2px_10px_rgba(75,14,30,0.06)]';
  }
}

export function WhyChooseBento() {
  return (
    <section
      id="trust"
      aria-labelledby="why-choose-heading"
      className="scroll-mt-36 bg-white py-14 md:scroll-mt-32 md:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="why-choose-heading"
            className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-dark-text sm:text-[32px]"
          >
            Why Choose CityCare Hospital?
          </h2>
          <p className="mt-2 text-[16px] text-muted-text">
            Where your family&rsquo;s health and comfort come first, always.
          </p>
        </div>

        {/* 4×2 Staggered Bento Grid matching Narayana Health layout rhythm */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-start lg:gap-5">
          {WHY_CHOOSE_CARDS.map((card) => {
            const isDark =
              card.tone === 'primary' ||
              card.tone === 'charcoal' ||
              card.tone === 'crimson';

            return (
              <article
                key={card.id}
                className={`flex min-h-[210px] flex-col justify-between rounded-[18px] p-6 transition-transform duration-200 hover:-translate-y-1 ${getToneClasses(
                  card.tone
                )} ${card.staggerClass}`}
              >
                <div>
                  <p className="text-[32px] font-bold leading-[1.1] tracking-[-0.025em]">
                    {card.value}
                  </p>
                  <h3
                    className={`mt-2 text-[18px] font-semibold leading-[1.3] ${
                      isDark ? 'text-white' : 'text-dark-text'
                    }`}
                  >
                    {card.label}
                  </h3>
                </div>
                <p
                  className={`mt-6 text-[14px] leading-[1.5] ${
                    isDark ? 'text-white/90' : 'text-body-text'
                  }`}
                >
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
