'use client';

import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Phone } from 'lucide-react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { HOSPITAL_INFO, SPECIALTIES } from '@/data/hospital';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSpecialty?: string;
  initialDoctorName?: string;
  onConfirmed: (referenceId: string, specialty: string) => void;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  specialty?: string;
  preferredDate?: string;
}

export function BookingModal({
  isOpen,
  onClose,
  initialSpecialty,
  initialDoctorName,
  onConfirmed,
}: BookingModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [specialty, setSpecialty] = useState(initialSpecialty || 'Cardiology');
  const [preferredDate, setPreferredDate] = useState('');
  const [insuranceType, setInsuranceType] = useState('Cashless TPA / Insurance');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSpecialty(initialSpecialty || 'Cardiology');
    setErrors({});
    setConfirmationRef(null);
  }, [isOpen, initialSpecialty]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Enter the patient name so our desk can register your visit.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number for SMS confirmation.';
    }
    if (!specialty) {
      nextErrors.specialty = 'Choose a department or specialty.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Select a preferred appointment date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const refCode = `CC-${Math.floor(100000 + Math.random() * 900000)}`;
    setErrors({});
    setConfirmationRef(refCode);
    onConfirmed(refCode, specialty);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        confirmationRef
          ? 'Appointment request received'
          : 'Request an appointment'
      }
      description={
        confirmationRef
          ? 'This v1 demo simulates confirmation without storing personal health data.'
          : initialDoctorName
            ? `Preferred doctor: ${initialDoctorName}. No account needed.`
            : 'Book as a new or returning patient. No login required.'
      }
    >
      {confirmationRef ? (
        <div className="space-y-5">
          <div className="rounded-[12px] border border-success/25 bg-success-bg p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-success"
                aria-hidden="true"
              />
              <div>
                <p className="text-[16px] font-semibold text-dark-text">
                  Reference number: {confirmationRef}
                </p>
                <p className="mt-1 text-[14px] leading-[1.5] text-body-text">
                  {fullName}, your {specialty} visit request for{' '}
                  <span className="font-medium">{preferredDate}</span> is noted
                  ({insuranceType}). Our OPD desk will call {phone} to confirm
                  your slot.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[12px] bg-page-bg p-4">
            <h3 className="text-[15px] font-semibold text-dark-text">
              What to bring
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[14px] text-body-text">
              <li>Government photo ID (Aadhaar, PAN, or Passport)</li>
              <li>Previous prescriptions and recent lab reports</li>
              <li>Health insurance e-card for cashless pre-authorization</li>
            </ul>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <Button variant="secondary" onClick={onClose}>
              Back to homepage
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <div className="rounded-[10px] border border-warning/30 bg-warning-bg px-3 py-2 text-[14px] leading-[1.45] text-warning-text">
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <p>
                For chest pain, severe bleeding, or breathing trouble, do not
                wait for a callback. Call{' '}
                <a
                  href={HOSPITAL_INFO.emergencyPhoneHref}
                  className="font-semibold underline"
                >
                  {HOSPITAL_INFO.emergencyPhoneDisplay}
                </a>{' '}
                or {HOSPITAL_INFO.ambulanceShort} now.
              </p>
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-full-name"
              className="mb-1 block text-[14px] font-medium text-dark-text"
            >
              Patient full name <span aria-hidden="true">*</span>
            </label>
            <input
              id="booking-full-name"
              type="text"
              autoComplete="name"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'booking-name-error' : undefined}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={`min-h-[44px] w-full rounded-[8px] border-[1.5px] bg-white px-3.5 text-[16px] text-dark-text focus:border-primary-teal focus:outline-none focus:ring-2 focus:ring-primary-teal/20 ${
                errors.fullName ? 'border-emergency' : 'border-border-subtle'
              }`}
              placeholder="e.g. Rohan Patil"
            />
            {errors.fullName && (
              <p
                id="booking-name-error"
                role="alert"
                className="mt-1 text-[14px] text-emergency"
              >
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-phone"
              className="mb-1 block text-[14px] font-medium text-dark-text"
            >
              Mobile number <span aria-hidden="true">*</span>
            </label>
            <input
              id="booking-phone"
              type="tel"
              autoComplete="tel"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? 'booking-phone-error' : 'booking-phone-help'
              }
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`min-h-[44px] w-full rounded-[8px] border-[1.5px] bg-white px-3.5 text-[16px] text-dark-text focus:border-primary-teal focus:outline-none focus:ring-2 focus:ring-primary-teal/20 ${
                errors.phone ? 'border-emergency' : 'border-border-subtle'
              }`}
              placeholder="+91 98200 12345"
            />
            <p id="booking-phone-help" className="mt-1 text-[14px] text-muted-text">
              We use this only to confirm your appointment slot.
            </p>
            {errors.phone && (
              <p
                id="booking-phone-error"
                role="alert"
                className="mt-1 text-[14px] text-emergency"
              >
                {errors.phone}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-specialty"
                className="mb-1 block text-[14px] font-medium text-dark-text"
              >
                Department <span aria-hidden="true">*</span>
              </label>
              <select
                id="booking-specialty"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.specialty)}
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="min-h-[46px] w-full rounded-[8px] border-[1.5px] border-border-subtle bg-white px-3 text-[16px] text-dark-text focus:border-primary-teal focus:outline-none focus:ring-2 focus:ring-primary-teal/20"
              >
                {SPECIALTIES.filter((s) => s.id !== 'emergency').map((spec) => (
                  <option key={spec.id} value={spec.name}>
                    {spec.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-date"
                className="mb-1 block text-[14px] font-medium text-dark-text"
              >
                Preferred date <span aria-hidden="true">*</span>
              </label>
              <input
                id="booking-date"
                type="date"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.preferredDate)}
                aria-describedby={
                  errors.preferredDate ? 'booking-date-error' : undefined
                }
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className={`min-h-[44px] w-full rounded-[8px] border-[1.5px] bg-white px-3 text-[16px] text-dark-text focus:border-primary-teal focus:outline-none focus:ring-2 focus:ring-primary-teal/20 ${
                  errors.preferredDate ? 'border-emergency' : 'border-border-subtle'
                }`}
              />
              {errors.preferredDate && (
                <p
                  id="booking-date-error"
                  role="alert"
                  className="mt-1 text-[14px] text-emergency"
                >
                  {errors.preferredDate}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-payment"
              className="mb-1 block text-[14px] font-medium text-dark-text"
            >
              Payment option
            </label>
            <select
              id="booking-payment"
              value={insuranceType}
              onChange={(e) => setInsuranceType(e.target.value)}
              className="min-h-[46px] w-full rounded-[8px] border-[1.5px] border-border-subtle bg-white px-3 text-[16px] text-dark-text focus:border-primary-teal focus:outline-none focus:ring-2 focus:ring-primary-teal/20"
            >
              <option>Cashless TPA / Insurance</option>
              <option>Self-pay (OPD consultation)</option>
              <option>Corporate health tie-up</option>
            </select>
          </div>

          <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={HOSPITAL_INFO.opdPhoneHref}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-[14px] font-medium text-primary-blue hover:underline"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Prefer calling? {HOSPITAL_INFO.opdPhoneDisplay}
            </a>
            <Button type="submit">Confirm request</Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
