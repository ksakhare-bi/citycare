'use client';

import React from 'react';
import Image from 'next/image';
import { Clock, Languages, MapPin, ShieldCheck, Star } from 'lucide-react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import type { Doctor } from '@/data/hospital';

interface DoctorProfileModalProps {
  doctor: Doctor | null;
  onClose: () => void;
  onBookDoctor: (doctor: Doctor) => void;
}

export function DoctorProfileModal({
  doctor,
  onClose,
  onBookDoctor,
}: DoctorProfileModalProps) {
  if (!doctor) return null;

  return (
    <Modal
      isOpen={Boolean(doctor)}
      onClose={onClose}
      title={doctor.name}
      description={doctor.credentials}
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[12px] bg-soft-blue">
            <Image
              src={doctor.photo}
              alt={doctor.photoAlt}
              fill
              sizes="112px"
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="text-[16px] font-semibold text-primary-teal-text">
              {doctor.specialty}
            </p>
            <p className="mt-1 text-[14px] text-body-text">
              {doctor.experienceYears} years of clinical experience
            </p>
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-soft-blue-subtle px-3 py-1 text-[14px] font-medium text-dark-text">
              <Star
                className="h-4 w-4 fill-warning text-warning"
                aria-hidden="true"
              />
              <span>
                {doctor.rating.toFixed(1)} ({doctor.reviewCount} patient reviews)
              </span>
            </div>
          </div>
        </div>

        <p className="text-[15px] leading-[1.6] text-body-text">{doctor.bio}</p>

        <dl className="space-y-3 rounded-[12px] border border-border-subtle bg-page-bg p-4 text-[14px]">
          <div className="flex items-start gap-2.5">
            <Clock
              className="mt-0.5 h-4 w-4 shrink-0 text-primary-blue"
              aria-hidden="true"
            />
            <div>
              <dt className="font-semibold text-dark-text">OPD timings</dt>
              <dd className="text-body-text">
                {doctor.opdTimings} (Next slot: {doctor.nextAvailable})
              </dd>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Languages
              className="mt-0.5 h-4 w-4 shrink-0 text-primary-blue"
              aria-hidden="true"
            />
            <div>
              <dt className="font-semibold text-dark-text">Languages spoken</dt>
              <dd className="text-body-text">{doctor.languages.join(', ')}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-primary-blue"
              aria-hidden="true"
            />
            <div>
              <dt className="font-semibold text-dark-text">Location</dt>
              <dd className="text-body-text">{doctor.location}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-primary-teal-text"
              aria-hidden="true"
            />
            <div>
              <dt className="font-semibold text-dark-text">Insurance</dt>
              <dd className="text-body-text">{doctor.insuranceAccepted}</dd>
            </div>
          </div>
        </dl>

        <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button
            onClick={() => {
              onClose();
              onBookDoctor(doctor);
            }}
          >
            Book Appointment with {doctor.name.split(' ').slice(0, 2).join(' ')}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
