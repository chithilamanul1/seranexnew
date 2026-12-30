"use client";
import React from 'react';

export function Sparkle({ className = '' }) {
  return (
    <svg viewBox="0 0 80 24" fill="white" aria-hidden="true" className={className}>
      <path d="M12 0c.9 7.4 4 10.900 12 12-8 1.100-11.100 4.600-12 12-.9-7.400-4-10.900-12-12 8-1.100 11.100-4.600 12-12Z" />
      <path d="M20 11.200 80 12l-60 .8Z" opacity=".75" />
    </svg>
  );
}

export function PageIntro({ title, intro, coil = 'hero', children }) {
  const coilSrc = coil === 'about' ? '/design/coil-about.webp' : '/design/coil-hero.webp';

  return (
    <section className="relative pb-12 pt-16 sm:pt-20 md:pb-20 md:pt-24 overflow-hidden">
      <img
        src={coilSrc}
        alt=""
        width={750}
        height={726}
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute right-[-15%] top-[-10%] w-[65%] sm:w-[50%] md:right-[-2%] md:top-0 md:w-[36%] lg:w-[32%] select-none brightness-[0.88] saturate-[1.2] opacity-80 animate-pulse transition-all duration-700"
      />
      <div className="relative z-10 max-w-4xl">
        <Sparkle className="mb-4 h-5 w-16 md:h-6 md:w-20" />
        <h1 className="text-balance font-display text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.04em] text-white">
          {title}
        </h1>
        <p className="mt-6 max-w-[36rem] text-base leading-relaxed text-mist md:mt-8 md:text-lg">
          {intro}
        </p>
        {children && <div className="mt-8 md:mt-10">{children}</div>}
      </div>
    </section>
  );
}
