import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { HOSPITAL_INFO, FEATURED_DOCTORS } from '@/data/hospital';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: `${HOSPITAL_INFO.name} | NABH-Accredited Multi-Specialty Care in Indore`,
  description:
    'Find experienced specialists, book OPD appointments online, explore cashless insurance options, and reach 24/7 emergency care at CityCare Hospital, Indore.',
  keywords: [
    'CityCare Hospital',
    'Indore hospital',
    'NABH accredited hospital',
    'book doctor appointment Indore',
    '24/7 emergency care',
    'cashless TPA hospital',
  ],
  openGraph: {
    title: `${HOSPITAL_INFO.name} | Trusted doctors, ready when you need us`,
    description:
      'NABH-accredited multi-specialty hospital in Indore offering 24/7 emergency services, experienced doctors, and cashless insurance support.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalOrganization',
        '@id': 'https://citycarehospital.example/#organization',
        name: HOSPITAL_INFO.name,
        telephone: HOSPITAL_INFO.emergencyPhoneHref.replace('tel:', ''),
        email: HOSPITAL_INFO.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: HOSPITAL_INFO.streetAddress,
          addressLocality: HOSPITAL_INFO.city,
          addressRegion: HOSPITAL_INFO.state,
          postalCode: HOSPITAL_INFO.postalCode,
          addressCountry: 'IN',
        },
        medicalSpecialty: [
          'Cardiology',
          'Orthopaedics',
          'Paediatrics',
          'Neurology',
          'Obstetrics and Gynaecology',
          'Oncology',
          'General Medicine',
          'Emergency Medicine',
        ],
      },
      {
        '@type': 'LocalBusiness',
        '@id': 'https://citycarehospital.example/#campus',
        name: `${HOSPITAL_INFO.name}, ${HOSPITAL_INFO.campusName}`,
        telephone: HOSPITAL_INFO.opdPhoneHref.replace('tel:', ''),
        openingHours: 'Mo-Su 00:00-23:59',
        address: {
          '@type': 'PostalAddress',
          streetAddress: HOSPITAL_INFO.streetAddress,
          addressLocality: HOSPITAL_INFO.city,
          addressRegion: HOSPITAL_INFO.state,
          postalCode: HOSPITAL_INFO.postalCode,
          addressCountry: 'IN',
        },
      },
      ...FEATURED_DOCTORS.map((doc) => ({
        '@type': 'Physician',
        name: doc.name,
        medicalSpecialty: doc.specialty,
        knowsLanguage: doc.languages,
        hospitalAffiliation: {
          '@id': 'https://citycarehospital.example/#organization',
        },
      })),
    ],
  };

  return (
    <html lang="en-IN" className={inter.variable}>
      <body className="min-h-screen bg-page-bg text-body-text antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
