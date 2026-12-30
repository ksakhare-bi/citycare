'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { MobileActionBar } from './MobileActionBar';
import { SearchModal } from './SearchModal';
import { BookingModal } from './BookingModal';
import { DoctorProfileModal } from './DoctorProfileModal';
import { Toast, type ToastMessage } from './ui/Toast';
import type { Doctor } from '@/data/hospital';

interface ShellContextValue {
  openSearch: () => void;
  openBooking: (preset?: { specialty?: string; doctorName?: string }) => void;
  showNotice: (title: string, description?: string, tone?: 'info' | 'success') => void;
}

const ShellContext = createContext<ShellContextValue | null>(null);

export function useSiteShell(): ShellContextValue {
  const ctx = useContext(ShellContext);
  if (!ctx) {
    throw new Error('useSiteShell must be used inside SiteShell');
  }
  return ctx;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState<{
    specialty?: string;
    doctorName?: string;
  }>({});
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showNotice = useCallback(
    (title: string, description?: string, tone: 'info' | 'success' = 'info') => {
      setToast({ id: Date.now(), title, description, tone });
    },
    []
  );

  const openBooking = useCallback(
    (preset?: { specialty?: string; doctorName?: string }) => {
      setBookingPreset(preset ?? {});
      setBookingOpen(true);
    },
    []
  );

  const openSearch = useCallback(() => setSearchOpen(true), []);

  return (
    <ShellContext.Provider value={{ openSearch, openBooking, showNotice }}>
      <div id="top" className="min-h-screen w-full overflow-x-clip bg-white text-body-text">
        <SiteHeader
          onOpenSearch={openSearch}
          onOpenBooking={openBooking}
          onNotice={(title, description) => showNotice(title, description, 'info')}
        />

        <main id="main-content">{children}</main>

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
    </ShellContext.Provider>
  );
}
