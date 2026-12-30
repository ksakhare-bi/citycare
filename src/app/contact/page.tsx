import React from 'react';
import type { Metadata } from 'next';
import { SiteShell } from '@/components/SiteShell';
import { ContactFormClient } from '@/components/ContactFormClient';
import { HOSPITAL_INFO } from '@/data/hospital';

export const metadata: Metadata = {
  title: `Contact Us | ${HOSPITAL_INFO.name}, ${HOSPITAL_INFO.city}`,
  description:
    'Contact CityCare Hospital in Indore for appointments, cashless insurance help, directions, or 24/7 emergency care.',
};

export default function ContactPage() {
  return (
    <SiteShell>
      <ContactFormClient />
    </SiteShell>
  );
}
