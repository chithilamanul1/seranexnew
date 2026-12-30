import React from 'react';
import Link from 'next/link';

export const circleClass =
  'grid size-32 shrink-0 place-items-center rounded-full bg-white px-3 text-center font-display text-[15px] font-semibold leading-tight tracking-[-0.02em] text-ink hover:scale-105 active:scale-95 transition-transform duration-150';

export function CircleLink({ href = '/contact', className = '', children }) {
  return (
    <Link href={href} className={`${circleClass} ${className}`}>
      {children}
    </Link>
  );
}
