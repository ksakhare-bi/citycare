'use client';

import React from 'react';
import { Calendar, Phone, Stethoscope } from 'lucide-react';
import { HOSPITAL_INFO } from '@/data/hospital';

interface MobileActionBarProps {
  onOpenBooking: () => void;
}

export function MobileActionBar({ onOpenBooking }: MobileActionBarProps) {
  return (
    <nav
      aria-label="Quick mobile actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle bg-page-bg px-3 py-2 shadow-[0_-4px_16px_rgba(75,14,30,0.08)] md:hidden"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href="#doctors"
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[8px] text-[14px] font-medium text-body-text hover:bg-soft-blue-subtle hover:text-primary-blue"
        >
          <Stethoscope className="h-4 w-4" aria-hidden="true" />
          <span>Doctors</span>
        </a>
        <button
          type="button"
          onClick={onOpenBooking}
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[8px] bg-primary-blue text-[14px] font-semibold text-white hover:bg-primary-blue-hover"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <span>Book</span>
        </button>
        <a
          href={HOSPITAL_INFO.emergencyPhoneHref}
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[8px] bg-emergency text-[14px] font-semibold text-white hover:bg-emergency-hover"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call ER</span>
        </a>
      </div>
    </nav>
  );
}
