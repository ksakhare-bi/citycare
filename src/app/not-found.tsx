import Link from 'next/link';
import { Phone } from 'lucide-react';
import { getButtonClasses } from '@/components/ui/Button';
import { HOSPITAL_INFO } from '@/data/hospital';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-page-bg px-4 py-16">
      <div className="max-w-md rounded-[16px] border border-border-subtle bg-white p-8 text-center shadow-[0_1px_3px_rgba(75,14,30,0.08)]">
        <p className="text-[14px] font-semibold text-primary-teal-text">
          Page not found
        </p>
        <h1 className="mt-2 text-[28px] font-bold leading-[1.25] text-dark-text">
          We could not find that page
        </h1>
        <p className="mt-3 text-[16px] leading-[1.6] text-body-text">
          Return to the CityCare Hospital homepage to find a doctor or request
          an appointment.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/" className={getButtonClasses({ variant: 'primary' })}>
            Go to homepage
          </Link>
          <a
            href={HOSPITAL_INFO.emergencyPhoneHref}
            className={getButtonClasses({ variant: 'emergency' })}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Emergency</span>
          </a>
        </div>
      </div>
    </main>
  );
}
