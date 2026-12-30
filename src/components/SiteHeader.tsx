'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldPlus,
  Siren,
  Stethoscope,
  Syringe,
  User,
  X,
} from 'lucide-react';
import { CityCareLogo } from './CityCareLogo';
import { Button } from './ui/Button';
import { HOSPITAL_INFO, SPECIALTIES } from '@/data/hospital';

interface SiteHeaderProps {
  onOpenSearch: () => void;
  onOpenBooking: (preset?: { specialty?: string; doctorName?: string }) => void;
  onNotice: (title: string, description: string) => void;
}

interface MenuLink {
  label: string;
  href?: string;
  action?: 'booking' | 'search' | 'notice';
  specialty?: string;
  noticeTitle?: string;
  noticeDescription?: string;
}

interface MegaColumn {
  heading?: string;
  icon?: 'shield' | 'stethoscope' | 'syringe';
  links: MenuLink[];
  viewAllHref?: string;
  viewAllLabel?: string;
}

interface NavGroup {
  id: string;
  label: string;
  title: string;
  subtitle?: string;
  columns: MegaColumn[];
  promo?: {
    image: string;
    imageAlt: string;
    heading?: string;
    caption: string;
  };
  cta?: {
    label: string;
    href?: string;
    action?: 'booking';
  };
}

const LOCATIONS = [
  { id: 'indore-vijay-nagar', label: 'Indore', detail: 'Vijay Nagar Main Campus' },
  { id: 'indore-palasia', label: 'Palasia', detail: 'Palasia OPD Clinic' },
  { id: 'indore-bhawarkua', label: 'Bhawarkua', detail: 'Bhawarkua Care Centre' },
  { id: 'mumbai', label: 'Mumbai', detail: 'Andheri Diagnostic Hub' },
];

const NAV_GROUPS: NavGroup[] = [
  {
    id: 'find-doctor',
    label: 'Find a Doctor',
    title: 'Find a Doctor',
    subtitle: 'Explore doctors by specialty and get expert medical guidance.',
    columns: [
      {
        links: [
          { label: 'Find a Cardiologist', action: 'booking', specialty: 'Cardiology' },
          { label: 'Find an Orthopaedician', action: 'booking', specialty: 'Orthopaedics' },
          { label: 'Find a Paediatrician', action: 'booking', specialty: 'Paediatrics' },
          { label: 'Find a Neurologist', action: 'booking', specialty: 'Neurology' },
        ],
      },
      {
        links: [
          { label: 'Find a Gynaecologist', action: 'booking', specialty: 'Women & Maternity' },
          { label: 'Find an Oncologist', action: 'booking', specialty: 'Oncology' },
          { label: 'Find a General Physician', action: 'booking', specialty: 'General Medicine' },
          { label: 'Search by language or name', action: 'search' },
        ],
      },
      {
        links: [
          { label: 'Featured Specialists', href: '#doctors' },
          { label: 'Book an OPD Visit', action: 'booking' },
        ],
        viewAllHref: '#doctors',
        viewAllLabel: 'View All',
      },
    ],
    promo: {
      image: '/images/hero-care.jpg',
      imageAlt: 'CityCare doctor speaking warmly with a patient and family',
      caption: '28+ years of family-first care in Indore, & counting.',
    },
  },
  {
    id: 'hospitals',
    label: 'Hospitals & Clinics',
    title: 'Hospitals & Clinics',
    subtitle: 'Discover CityCare campuses and outpatient clinics near you.',
    columns: [
      {
        links: [
          { label: 'Vijay Nagar Main Campus, Indore', href: '#location' },
          {
            label: 'Palasia OPD Clinic, Indore',
            action: 'notice',
            noticeTitle: 'Palasia OPD Clinic (Preview)',
            noticeDescription:
              'Open Mon–Sat, 9:00 am – 7:00 pm. Paediatrics, diagnostics & pharmacy.',
          },
          {
            label: 'Bhawarkua Care Centre, Indore',
            action: 'notice',
            noticeTitle: 'Bhawarkua Care Centre (Preview)',
            noticeDescription:
              'Open Mon–Sat, 8:30 am – 6:30 pm. Orthopaedics, physiotherapy & lab tests.',
          },
        ],
      },
      {
        links: [
          {
            label: 'Andheri Diagnostic Hub, Mumbai',
            action: 'notice',
            noticeTitle: 'Andheri Diagnostic Hub (Preview)',
            noticeDescription:
              'NABL-certified imaging, pathology labs, and specialist tele-consults.',
          },
          {
            label: 'Parking & Gate Directions',
            action: 'notice',
            noticeTitle: 'Parking & Directions',
            noticeDescription: HOSPITAL_INFO.parkingNote,
          },
        ],
        viewAllHref: '#location',
        viewAllLabel: 'View Campus Details',
      },
    ],
    promo: {
      image: '/images/hero-banner.jpg',
      imageAlt: 'Modern CityCare Hospital twilight atrium and clinical corridor',
      heading: 'Accreditations',
      caption: 'NABH Accredited hospital, NABL Certified labs & 24/7 trauma care.',
    },
  },
  {
    id: 'specialities',
    label: 'Specialities',
    title: 'Treatments & Specialities',
    subtitle: 'Find the right expertise for your health needs.',
    columns: [
      {
        heading: 'Centres of Excellence',
        icon: 'shield',
        links: SPECIALTIES.slice(0, 5).map((spec) => ({
          label: spec.name,
          action: spec.id === 'emergency' ? undefined : ('booking' as const),
          href: spec.id === 'emergency' ? HOSPITAL_INFO.emergencyPhoneHref : undefined,
          specialty: spec.name,
        })),
        viewAllHref: '#specialties',
        viewAllLabel: 'View All',
      },
      {
        heading: 'Clinical Specialities',
        icon: 'stethoscope',
        links: [
          { label: 'Adult Cardiology', action: 'booking', specialty: 'Cardiology' },
          { label: 'Joint Replacement', action: 'booking', specialty: 'Orthopaedics' },
          { label: 'Child & Newborn Care', action: 'booking', specialty: 'Paediatrics' },
          { label: 'Neurology & Stroke', action: 'booking', specialty: 'Neurology' },
          { label: 'Maternity & PCOS', action: 'booking', specialty: 'Women & Maternity' },
        ],
        viewAllHref: '#specialties',
        viewAllLabel: 'View All',
      },
      {
        heading: 'Procedures & Tests',
        icon: 'stethoscope',
        links: [
          { label: 'ECG & Echo Screening', action: 'booking', specialty: 'Cardiology' },
          { label: 'Digital X-Ray & Spine', action: 'booking', specialty: 'Orthopaedics' },
          { label: 'Vaccinations', action: 'booking', specialty: 'Paediatrics' },
          { label: 'Cancer Screening', action: 'booking', specialty: 'Oncology' },
          { label: 'Annual Health Check', action: 'booking', specialty: 'General Medicine' },
        ],
        viewAllHref: '#search-directory',
        viewAllLabel: 'Browse A–Z',
      },
      {
        heading: 'Common Searches',
        icon: 'syringe',
        links: [
          { label: 'Chest Pain', action: 'search' },
          { label: 'Knee Pain', action: 'search' },
          { label: 'Child Fever', action: 'search' },
          { label: 'High Blood Pressure', action: 'search' },
          { label: 'Diabetes Care', action: 'search' },
        ],
        viewAllHref: '#search-directory',
        viewAllLabel: 'View All',
      },
    ],
  },
  {
    id: 'patients',
    label: 'Patients & Visitors',
    title: 'Patients & Visitors',
    subtitle: 'Helpful information to make your visit smooth and stress-free.',
    columns: [
      {
        links: [
          { label: 'Pre-Visit Checklist & Guides', href: '#health-guides' },
          {
            label: 'OPD & Visiting Hours',
            action: 'notice',
            noticeTitle: 'OPD & Visiting Hours',
            noticeDescription: HOSPITAL_INFO.hours,
          },
          {
            label: 'Parking & Campus Directions',
            action: 'notice',
            noticeTitle: 'Parking & Directions',
            noticeDescription: HOSPITAL_INFO.parkingNote,
          },
          { label: 'Why Choose CityCare', href: '#trust' },
        ],
      },
    ],
  },
  {
    id: 'checkups',
    label: 'Health Checkups',
    title: 'Health Checkups',
    subtitle: 'See our range of preventive health checkup packages. Choose what suits you.',
    columns: [
      {
        links: [
          { label: 'Healthy Heart Package (₹2,499)', href: '#insurance' },
          { label: 'Wellness 360 Check (₹3,999)', href: '#insurance' },
          { label: 'Women & Family Screening (₹2,999)', href: '#insurance' },
        ],
      },
    ],
    cta: {
      label: 'Explore Available Packages',
      href: '#insurance',
    },
  },
  {
    id: 'insurance',
    label: 'Insurance',
    title: 'Health Insurance',
    subtitle: 'Cashless admission guidance with 40+ insurers and TPA partners.',
    columns: [
      {
        heading: 'Cashless & Billing',
        icon: 'shield',
        links: [
          { label: 'Accepted Insurers & TPAs', href: '#insurance' },
          { label: '4-Step Cashless Admission Guide', href: '#health-guides' },
          {
            label: 'Check Pre-Authorization Desk',
            action: 'notice',
            noticeTitle: 'Cashless TPA Helpdesk',
            noticeDescription: `Call ${HOSPITAL_INFO.opdPhoneDisplay} with your policy e-card for a quick coverage check.`,
          },
        ],
      },
    ],
    promo: {
      image: '/images/pkg-women.jpg',
      imageAlt: 'Doctor reviewing health plan details on a tablet with a patient',
      caption: 'Cashless insurance support tailored for your family.',
    },
  },
];

function ColumnIcon({ icon }: { icon: MegaColumn['icon'] }) {
  const cls = 'h-5 w-5 shrink-0 text-primary-blue';
  if (icon === 'shield') return <ShieldPlus className={cls} aria-hidden="true" />;
  if (icon === 'syringe') return <Syringe className={cls} aria-hidden="true" />;
  if (icon === 'stethoscope') return <Stethoscope className={cls} aria-hidden="true" />;
  return null;
}

export function SiteHeader({
  onOpenSearch,
  onOpenBooking,
  onNotice,
}: SiteHeaderProps) {
  const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0]);
  const [locationOpen, setLocationOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const activeGroup = NAV_GROUPS.find((g) => g.id === openMenuId) ?? null;

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (id: string) => {
    clearCloseTimer();
    setLocationOpen(false);
    setOpenMenuId(id);
  };

  const scheduleCloseMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenuId(null);
    }, 120);
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenMenuId(null);
        setLocationOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenuId(null);
        setLocationOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleItemClick = (item: MenuLink) => {
    clearCloseTimer();
    setOpenMenuId(null);
    setMobileMenuOpen(false);
    if (item.action === 'booking') {
      onOpenBooking(item.specialty ? { specialty: item.specialty } : undefined);
    } else if (item.action === 'search') {
      onOpenSearch();
    } else if (item.action === 'notice' && item.noticeTitle) {
      onNotice(item.noticeTitle, item.noticeDescription ?? '');
    }
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-border-subtle bg-white shadow-[0_2px_6px_rgba(75,14,30,0.07)]"
    >
      {/* TIER 1 — Utility & Brand Row */}
      <div className="border-b border-border-subtle">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-2 px-4 py-2.5 md:px-6 lg:px-8 lg:py-3">
          {/* Left: Brand Logo + Milestone divider */}
          <div className="flex shrink-0 items-center gap-3.5">
            <a
              href="#top"
              className="flex items-center rounded-[8px]"
              aria-label="CityCare Hospital home"
            >
              <CityCareLogo />
            </a>

            <div
              className="hidden sm:flex items-center gap-2 border-l border-border-strong pl-3.5"
              aria-label="28 plus years of trusted care"
            >
              <span className="text-[28px] font-bold leading-none tracking-[-0.03em] text-primary-blue">
                28+
              </span>
              <span className="flex flex-col text-[14px] font-medium leading-[1.1] text-muted-text">
                <span>years of</span>
                <span>trusted care</span>
              </span>
            </div>
          </div>

          {/* Right: Desktop Utility Bar */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            <a
              href={HOSPITAL_INFO.emergencyPhoneHref}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] px-1.5 text-[15px] font-semibold text-emergency hover:bg-emergency/5 whitespace-nowrap"
              aria-label={`24/7 Emergency line ${HOSPITAL_INFO.emergencyPhoneDisplay}`}
            >
              <Siren className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              <span>24/7 Emergency</span>
            </a>

            <a
              href={HOSPITAL_INFO.opdPhoneHref}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] px-1.5 text-[15px] font-medium text-dark-text hover:text-accent-teal whitespace-nowrap"
              aria-label={`Call OPD desk ${HOSPITAL_INFO.opdPhoneDisplay}`}
            >
              <Phone
                className="h-4 w-4 shrink-0 text-primary-blue"
                aria-hidden="true"
              />
              <span>{HOSPITAL_INFO.opdPhoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] px-1.5 text-[15px] font-medium text-dark-text hover:text-accent-teal cursor-pointer whitespace-nowrap"
            >
              <Search className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
              <span>Search</span>
            </button>

            {/* Location Selector Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={locationOpen}
                aria-haspopup="listbox"
                aria-controls="header-location-menu"
                onClick={() => {
                  setOpenMenuId(null);
                  setLocationOpen((prev) => !prev);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] px-1.5 text-[15px] font-medium text-dark-text hover:text-accent-teal cursor-pointer whitespace-nowrap"
              >
                <MapPin className="h-[17px] w-[17px] shrink-0 text-primary-teal-text" aria-hidden="true" />
                <span>{selectedLocation.label}</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-text transition-transform ${
                    locationOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {locationOpen && (
                <ul
                  id="header-location-menu"
                  role="listbox"
                  aria-label="Choose hospital location"
                  className="absolute right-0 top-full z-50 mt-2 w-60 rounded-[12px] border border-border-subtle bg-white p-1.5 shadow-[0_12px_28px_rgba(75,14,30,0.12)]"
                >
                  {LOCATIONS.map((loc) => {
                    const isSelected = loc.id === selectedLocation.id;
                    return (
                      <li key={loc.id} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedLocation(loc);
                            setLocationOpen(false);
                            onNotice(
                              `Location set to ${loc.label}`,
                              `Showing details for ${loc.detail}.`
                            );
                          }}
                          className={`flex w-full flex-col rounded-[8px] px-3 py-2 text-left transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-soft-blue text-primary-blue'
                              : 'hover:bg-page-bg text-dark-text'
                          }`}
                        >
                          <span className="text-[15px] font-semibold">
                            {loc.label}
                          </span>
                          <span className="text-[14px] text-muted-text">
                            {loc.detail}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                onNotice(
                  'Patient login preview',
                  'Reports, billing, and appointment history will be available inside the patient portal in the next phase.'
                )
              }
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] pl-1.5 pr-0 text-[15px] font-medium text-dark-text hover:text-accent-teal cursor-pointer whitespace-nowrap"
            >
              <User className="h-[17px] w-[17px] shrink-0" aria-hidden="true" />
              <span>Login</span>
            </button>
          </div>

          {/* Mobile / Tablet Quick Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search doctors and services"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] border border-border-subtle bg-white text-body-text hover:bg-soft-blue-subtle"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>

            <a
              href={HOSPITAL_INFO.emergencyPhoneHref}
              aria-label={`Call 24/7 Emergency ${HOSPITAL_INFO.emergencyPhoneDisplay}`}
              className="flex min-h-[44px] items-center gap-1 rounded-[8px] bg-emergency px-3 text-[14px] font-semibold text-white hover:bg-emergency-hover whitespace-nowrap"
            >
              <Siren className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>SOS</span>
            </a>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] border border-border-subtle bg-white text-dark-text hover:bg-page-bg"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* TIER 2 — Desktop Hover Mega-Menu Navigation Row (Narayana Health style) */}
      <nav
        aria-label="Primary navigation"
        className="relative hidden lg:block bg-white"
        onMouseLeave={scheduleCloseMenu}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 md:px-6 lg:px-8">
          <ul className="-ml-2 flex min-w-0 items-center gap-0.5 xl:-ml-2.5 xl:gap-2">
            {NAV_GROUPS.map((group) => {
              const isOpen = openMenuId === group.id;
              return (
                <li
                  key={group.id}
                  onMouseEnter={() => openMenu(group.id)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    aria-controls={`nav-mega-${group.id}`}
                    onClick={() => (isOpen ? setOpenMenuId(null) : openMenu(group.id))}
                    className={`relative inline-flex min-h-[48px] items-center gap-1 px-2 xl:px-2.5 text-[14px] xl:text-[15px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isOpen
                        ? 'text-primary-blue'
                        : 'text-body-text hover:text-primary-blue'
                    }`}
                  >
                    <span
                      className={
                        isOpen
                          ? 'underline decoration-primary-blue decoration-2 underline-offset-[6px]'
                          : ''
                      }
                    >
                      {group.label}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isOpen
                          ? 'rotate-180 text-primary-blue'
                          : 'text-muted-text'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="py-1.5 shrink-0">
            <Button
              size="compact"
              onClick={() => onOpenBooking()}
              className="px-4 xl:px-5"
            >
              Book Appointment
            </Button>
          </div>
        </div>

        {/* Centered Container-Width Floating Mega-Menu Panel + Dimmed Backdrop */}
        {activeGroup && (
          <>
            {/* Dimmed backdrop below header */}
            <div
              aria-hidden="true"
              onClick={() => setOpenMenuId(null)}
              className="fixed inset-x-0 bottom-0 top-[113px] z-30 bg-[#0f172a]/45 backdrop-blur-[1px]"
            />

            {/* Floating mega-menu aligned to header container width */}
            <div
              id={`nav-mega-${activeGroup.id}`}
              role="menu"
              aria-label={activeGroup.title}
              onMouseEnter={clearCloseTimer}
              onMouseLeave={scheduleCloseMenu}
              className="absolute inset-x-0 top-full z-50 pt-3"
            >
              <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
                <div className="rounded-[20px] bg-white p-7 shadow-[0_24px_56px_rgba(15,23,42,0.18)] lg:p-8">
                  <div
                    className={`grid gap-6 ${
                      activeGroup.promo ? 'lg:grid-cols-12' : 'grid-cols-1'
                    }`}
                  >
                    {/* Left / Main content */}
                    <div className={activeGroup.promo ? 'lg:col-span-8' : ''}>
                      <h2 className="text-[24px] font-bold leading-[1.2] tracking-[-0.02em] text-dark-text">
                        {activeGroup.title}
                      </h2>
                      {activeGroup.subtitle && (
                        <p className="mt-1.5 text-[15px] text-muted-text">
                          {activeGroup.subtitle}
                        </p>
                      )}

                      <div className="mt-5 rounded-[16px] bg-page-bg p-6">
                        <div
                          className={`grid gap-x-6 gap-y-5 ${
                            activeGroup.columns.length === 4
                              ? 'sm:grid-cols-2 lg:grid-cols-4'
                              : activeGroup.columns.length === 3
                                ? 'sm:grid-cols-3'
                                : activeGroup.columns.length === 2
                                  ? 'sm:grid-cols-2'
                                  : 'grid-cols-1'
                          }`}
                        >
                          {activeGroup.columns.map((col, colIdx) => (
                            <div key={col.heading ?? colIdx}>
                              {col.heading && (
                                <div className="mb-3 flex items-center gap-2">
                                  <ColumnIcon icon={col.icon} />
                                  <h3 className="text-[16px] font-semibold text-dark-text">
                                    {col.heading}
                                  </h3>
                                </div>
                              )}
                              <ul className="space-y-2.5">
                                {col.links.map((link) => (
                                  <li key={link.label}>
                                    {link.href && !link.action ? (
                                      <a
                                        role="menuitem"
                                        href={link.href}
                                        onClick={() => setOpenMenuId(null)}
                                        className="block text-[15px] text-body-text transition-colors hover:text-primary-blue"
                                      >
                                        {link.label}
                                      </a>
                                    ) : (
                                      <button
                                        role="menuitem"
                                        type="button"
                                        onClick={() => handleItemClick(link)}
                                        className="block w-full text-left text-[15px] text-body-text transition-colors hover:text-primary-blue cursor-pointer"
                                      >
                                        {link.label}
                                      </button>
                                    )}
                                  </li>
                                ))}
                              </ul>

                              {col.viewAllHref && (
                                <a
                                  role="menuitem"
                                  href={col.viewAllHref}
                                  onClick={() => setOpenMenuId(null)}
                                  className="mt-3.5 inline-block text-[15px] font-semibold text-primary-blue underline underline-offset-4 hover:text-primary-blue-hover"
                                >
                                  {col.viewAllLabel ?? 'View All'}
                                </a>
                              )}
                            </div>
                          ))}
                        </div>

                        {activeGroup.cta && (
                          <div className="mt-5">
                            <a
                              role="menuitem"
                              href={activeGroup.cta.href ?? '#insurance'}
                              onClick={() => setOpenMenuId(null)}
                              className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-primary-blue px-6 text-[15px] font-semibold text-white transition-colors hover:bg-primary-blue-hover"
                            >
                              {activeGroup.cta.label}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right vertical photo promo card (matching Narayana's Find a Doctor / Hospitals / Insurance) */}
                    {activeGroup.promo && (
                      <div className="relative hidden min-h-[280px] overflow-hidden rounded-[16px] bg-soft-blue lg:col-span-4 lg:block">
                        <Image
                          src={activeGroup.promo.image}
                          alt={activeGroup.promo.imageAlt}
                          fill
                          sizes="360px"
                          className="object-cover object-top"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#1f070e]/85 via-[#1f070e]/20 to-transparent"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                          {activeGroup.promo.heading && (
                            <p className="text-[17px] font-bold text-white">
                              {activeGroup.promo.heading}
                            </p>
                          )}
                          <p className="mt-1 text-[14px] leading-[1.45] text-white/95">
                            {activeGroup.promo.caption}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </nav>

      {/* Mobile Compact Emergency + Location Strip */}
      <div className="flex items-center justify-between gap-2 bg-white px-3 py-1.5 text-[14px] sm:px-4 lg:hidden">
        <a
          href={HOSPITAL_INFO.emergencyPhoneHref}
          className="font-semibold text-emergency whitespace-nowrap hover:underline"
        >
          24/7: {HOSPITAL_INFO.emergencyPhoneDisplay}
        </a>
        <span className="inline-flex items-center gap-1 font-medium text-dark-text whitespace-nowrap">
          <MapPin className="h-3.5 w-3.5 text-primary-teal-text" aria-hidden="true" />
          {selectedLocation.label}
        </span>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="max-h-[70vh] overflow-y-auto border-t border-border-subtle bg-white px-4 pb-5 pt-3 shadow-[0_12px_24px_rgba(75,14,30,0.08)] lg:hidden"
        >
          <ul className="divide-y divide-border-subtle">
            {NAV_GROUPS.map((group) => {
              const expanded = mobileExpandedId === group.id;
              const flatLinks = group.columns.flatMap((c) => c.links);
              return (
                <li key={group.id}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setMobileExpandedId(expanded ? null : group.id)
                    }
                    className="flex min-h-[48px] w-full items-center justify-between text-left text-[16px] font-medium text-dark-text"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-muted-text transition-transform ${
                        expanded ? 'rotate-180 text-accent-teal' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <ul className="mb-3 space-y-1 pl-3">
                      {flatLinks.map((item) =>
                        item.href && !item.action ? (
                          <li key={item.label}>
                            <a
                              href={item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex min-h-[44px] items-center rounded-[8px] px-2 text-[15px] text-body-text hover:bg-soft-blue-subtle hover:text-accent-teal"
                            >
                              {item.label}
                            </a>
                          </li>
                        ) : (
                          <li key={item.label}>
                            <button
                              type="button"
                              onClick={() => handleItemClick(item)}
                              className="flex min-h-[44px] w-full items-center rounded-[8px] px-2 text-left text-[15px] text-body-text hover:bg-soft-blue-subtle hover:text-accent-teal"
                            >
                              {item.label}
                            </button>
                          </li>
                        )
                      )}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-border-subtle pt-4">
            <Button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full"
            >
              Book Appointment
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setMobileMenuOpen(false);
                onNotice(
                  'Patient login preview',
                  'Reports, billing, and appointment history will be available inside the patient portal in the next phase.'
                );
              }}
              className="w-full"
            >
              Login
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
