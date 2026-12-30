"use client";
import React from 'react';
import Link from 'next/link';

export function ContactCta({
  title = "Let's try our service now!",
  text = 'Tell us what slows your team down. We’ll build the custom software, modern web platform, or AI agent that takes it off their hands.',
}) {
  return (
    <section className="relative my-16 overflow-hidden flex flex-col items-start gap-8 rounded-[2.5rem] bg-violet-brand px-7 py-12 md:flex-row md:items-center md:justify-between md:gap-10 md:px-14 md:py-20 shadow-2xl">
      <div className="relative z-10 max-w-2xl">
        <h2 className="font-display text-[2.25rem] font-bold leading-[1.1] tracking-[-0.035em] text-white sm:text-5xl lg:text-[56px]">
          {title}
        </h2>
        <p className="mt-5 max-w-lg text-base text-white/90 leading-relaxed md:text-lg">
          {text}
        </p>
      </div>
      <Link
        href="/contact"
        className="relative z-10 grid size-32 sm:size-36 lg:size-40 shrink-0 place-items-center rounded-full bg-white px-3 text-center font-display text-[15px] lg:text-[17px] font-semibold leading-tight tracking-[-0.02em] text-ink shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 hover:bg-lilac hover:text-ink"
      >
        <span>Get Started</span>
      </Link>
    </section>
  );
}
