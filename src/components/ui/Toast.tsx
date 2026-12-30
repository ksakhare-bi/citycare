'use client';

import React, { useEffect } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  title: string;
  description?: string;
  tone?: 'info' | 'success';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onDismiss, 5000);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isSuccess = toast.tone === 'success';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="fixed right-4 bottom-20 md:bottom-6 z-[60] w-[calc(100%-2rem)] max-w-sm rounded-[12px] border border-border-subtle bg-white p-4 shadow-[0_20px_40px_rgba(75,14,30,0.15)]"
    >
      <div className="flex items-start gap-3">
        <div
          className={`mt-0.5 shrink-0 ${
            isSuccess ? 'text-success' : 'text-primary-blue'
          }`}
          aria-hidden="true"
        >
          {isSuccess ? (
            <CheckCircle2 className="h-5 w-5" />
          ) : (
            <Info className="h-5 w-5" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold text-dark-text">
            {toast.title}
          </p>
          {toast.description && (
            <p className="mt-1 text-[14px] leading-[1.45] text-body-text">
              {toast.description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-[8px] text-muted-text hover:bg-page-bg hover:text-dark-text"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
