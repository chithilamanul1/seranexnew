import React from 'react';

export function Sparkle({ className = '' }) {
  return (
    <svg viewBox="0 0 80 24" fill="white" aria-hidden="true" className={className}>
      <path d="M12 0c.9 7.4 4 10.900 12 12-8 1.100-11.100 4.600-12 12-.9-7.400-4-10.900-12-12 8-1.100 11.100-4.600 12-12Z" />
      <path d="M20 11.200 80 12l-60 .8Z" opacity=".75" />
    </svg>
  );
}
