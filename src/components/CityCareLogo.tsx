import React from 'react';

export function CityCareLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="#4B0E1E" />
        <path
          d="M15.5 8.5C15.5 7.94772 15.9477 7.5 16.5 7.5H19.5C20.0523 7.5 20.5 7.94772 20.5 8.5V15.5H27.5C28.0523 15.5 28.5 15.9477 28.5 16.5V19.5C28.5 20.0523 28.0523 20.5 27.5 20.5H20.5V27.5C20.5 28.0523 20.0523 28.5 19.5 28.5H16.5C15.9477 28.5 15.5 28.0523 15.5 27.5V20.5H8.5C7.94772 20.5 7.5 20.0523 7.5 19.5V16.5C7.5 15.9477 7.94772 15.5 8.5 15.5H15.5V8.5Z"
          fill="#FFFFFF"
        />
        <rect x="15.5" y="15.5" width="5" height="5" rx="1" fill="#CC0066" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[18px] font-bold tracking-[-0.02em] text-accent-teal">
          CityCare
        </span>
        <span className="mt-0.5 text-[14px] font-medium text-muted-text">
          Hospital
        </span>
      </span>
    </span>
  );
}
