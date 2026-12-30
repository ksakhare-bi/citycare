'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { HOSPITAL_INFO } from '@/data/hospital';
import { Breadcrumb } from './ui/Breadcrumb';
import { Button } from './ui/Button';
import { useSiteShell } from './SiteShell';

export function ContactFormClient() {
  const { showNotice } = useSiteShell();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10 || !message.trim()) {
      setError('Enter your name, a valid 10-digit mobile number, and your message.');
      return;
    }
    if (!consent) {
      setError('Please accept the privacy consent checkbox before sending.');
      return;
    }
    setError('');
    setSent(true);
    showNotice('Message received (demo)', 'Our patient helpdesk will respond soon.', 'success');
  };

  return (
    <div className="bg-white pb-16 pt-8">
      <div className="mx-auto max-w-[1240px] px-4 md:px-6 lg:px-8">
        <Breadcrumb items={[{ label: 'Contact Us' }]} />

        <h1 className="mt-4 text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-dark-text sm:text-[36px]">
          Contact {HOSPITAL_INFO.name}
        </h1>
        <p className="mt-2 max-w-[60ch] text-[16px] text-muted-text">
          Reach our OPD desk, insurance helpdesk, or campus reception in{' '}
          {HOSPITAL_INFO.city}.
        </p>

        <div className="mt-6 rounded-[12px] border border-emergency/30 p-4 text-[15px] text-dark-text">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-emergency" aria-hidden="true" />
            <p>
              <strong>Medical emergency?</strong> Do not use this form. Call{' '}
              <a
                href={HOSPITAL_INFO.emergencyPhoneHref}
                className="font-bold text-emergency underline"
              >
                {HOSPITAL_INFO.emergencyPhoneDisplay}
              </a>{' '}
              or ambulance <strong>{HOSPITAL_INFO.ambulanceShort}</strong> immediately.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Contact Channels */}
          <div className="flex h-full flex-col gap-4 lg:col-span-5">
            <div className="flex-1 rounded-[14px] border border-border-subtle p-6">
              <h2 className="text-[18px] font-bold text-dark-text">
                {HOSPITAL_INFO.campusName}
              </h2>
              <ul className="mt-4 space-y-3 text-[15px] text-body-text">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary-blue" aria-hidden="true" />
                  <span>
                    {HOSPITAL_INFO.streetAddress}, {HOSPITAL_INFO.city},{' '}
                    {HOSPITAL_INFO.state} {HOSPITAL_INFO.postalCode}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-emergency" aria-hidden="true" />
                  <a
                    href={HOSPITAL_INFO.emergencyPhoneHref}
                    className="font-semibold text-emergency hover:underline"
                  >
                    24/7 Emergency: {HOSPITAL_INFO.emergencyPhoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-primary-blue" aria-hidden="true" />
                  <a
                    href={HOSPITAL_INFO.opdPhoneHref}
                    className="font-medium text-primary-blue hover:underline"
                  >
                    OPD Desk: {HOSPITAL_INFO.opdPhoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  <a
                    href={HOSPITAL_INFO.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium hover:underline"
                  >
                    WhatsApp Patient Desk
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-primary-blue" aria-hidden="true" />
                  <a
                    href={`mailto:${HOSPITAL_INFO.email}`}
                    className="text-primary-blue hover:underline break-words"
                  >
                    {HOSPITAL_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-primary-teal-text" aria-hidden="true" />
                  <span>{HOSPITAL_INFO.hours}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-[14px] border border-border-subtle bg-soft-blue-subtle p-5 text-[14px] text-body-text">
              <p className="font-semibold text-dark-text">Parking &amp; access</p>
              <p className="mt-1">{HOSPITAL_INFO.parkingNote}</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="flex h-full flex-col rounded-[16px] border border-border-subtle bg-white p-6 sm:p-8 shadow-[0_2px_10px_rgba(15,23,42,0.06)] lg:col-span-7">
            <h2 className="text-[22px] font-bold text-dark-text">
              Send us a message
            </h2>
            <p className="mt-1 text-[14px] text-muted-text">
              For appointments, billing queries, or feedback. (v1 demo — no data is stored.)
            </p>

            {sent ? (
              <div className="mt-6 rounded-[12px] border border-success/25 bg-success-bg p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                  <div>
                    <p className="text-[16px] font-semibold text-dark-text">
                      Thank you, {name}
                    </p>
                    <p className="mt-1 text-[14px] text-body-text">
                      We have logged your message in this preview. For immediate
                      assistance, call {HOSPITAL_INFO.opdPhoneDisplay}.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1 block text-[14px] font-medium text-dark-text">
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="min-h-[46px] w-full rounded-[8px] border-[1.5px] border-border-subtle px-3 text-[15px] focus:border-primary-teal focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="mb-1 block text-[14px] font-medium text-dark-text">
                      Mobile Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98200 12345"
                      className="min-h-[46px] w-full rounded-[8px] border-[1.5px] border-border-subtle px-3 text-[15px] focus:border-primary-teal focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-email" className="mb-1 block text-[14px] font-medium text-dark-text">
                    Email ID
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-h-[46px] w-full rounded-[8px] border-[1.5px] border-border-subtle px-3 text-[15px] focus:border-primary-teal focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="c-msg" className="mb-1 block text-[14px] font-medium text-dark-text">
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-[8px] border-[1.5px] border-border-subtle p-3 text-[15px] focus:border-primary-teal focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-[14px] text-body-text">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-primary-blue"
                  />
                  <span>
                    I consent to CityCare Hospital contacting me about this
                    request.
                  </span>
                </label>

                {error && (
                  <p role="alert" className="text-[14px] font-medium text-emergency">
                    {error}
                  </p>
                )}

                <Button type="submit">Send Message</Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
