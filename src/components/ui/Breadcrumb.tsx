import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({
  items,
  tone = 'dark',
}: {
  items: BreadcrumbItem[];
  tone?: 'dark' | 'light';
}) {
  const textClass = tone === 'light' ? 'text-white/85' : 'text-muted-text';
  const activeClass = tone === 'light' ? 'text-white font-semibold' : 'text-dark-text font-semibold';
  const hoverClass = tone === 'light' ? 'hover:text-white hover:underline' : 'hover:text-primary-blue hover:underline';

  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-[14px] ${textClass}`}>
      <Link
        href="/"
        aria-label="Home"
        className={`inline-flex items-center gap-1 ${hoverClass}`}
      >
        <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            <ChevronRight className="h-4 w-4 shrink-0 opacity-65" aria-hidden="true" />
            {item.href && !isLast ? (
              <Link href={item.href} className={hoverClass}>
                {item.label}
              </Link>
            ) : (
              <span aria-current={isLast ? 'page' : undefined} className={activeClass}>
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
