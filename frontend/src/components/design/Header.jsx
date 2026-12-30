"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export function Header({ active = 'work', announcement = 'Smart software, built in Sri Lanka' }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/', id: 'home' },
    { label: 'Company', href: '/company', id: 'company' },
    { label: 'Services', href: '/services', id: 'services' },
    { label: 'Our Work', href: '/our-work', id: 'work' },
    { label: 'News', href: '/news', id: 'news' },
    { label: 'Contact', href: '/contact', id: 'contact' },
  ];

  return (
    <header className="relative z-50">
      {/* Announcement top pill bar */}
      <div className="flex min-h-9 items-center justify-center gap-3 rounded-b-2xl bg-indigo-bar px-4 py-1.5 text-xs font-medium text-white sm:text-[13px]">
        <span className="truncate">{announcement}</span>
        <Link
          href="/our-work"
          className="relative shrink-0 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold leading-none text-ink hover:bg-lilac transition-colors"
        >
          View Work
        </Link>
      </div>

      {/* Main navigation */}
      <div className="flex items-center justify-between gap-6 py-5 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="Seranex home" className="justify-self-start flex items-center gap-2.5 group">
          <img
            src="/design/seranex-mark.webp"
            alt="Seranex Logo"
            width={40}
            height={40}
            className="h-9 sm:h-10 w-auto transition-transform group-hover:scale-105"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <span className="font-display text-xl sm:text-2xl font-bold tracking-[-0.03em] text-white">
            Seranex
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex xl:gap-10">
          {navLinks.map((link) => {
            const isCurrent = link.id === active;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`whitespace-nowrap font-display text-[15px] font-medium transition-colors duration-150 ease-strong hover:text-white ${
                  isCurrent ? 'text-white border-b-2 border-lilac pb-0.5' : 'text-mist'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 lg:justify-end">
          <Link
            href="/contact"
            className="hidden whitespace-nowrap rounded-full border border-white px-6 py-2.5 font-display text-sm font-medium leading-none text-white transition-colors duration-150 ease-strong hover:bg-white hover:text-ink sm:block"
          >
            Get In Touch
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded-full border border-white/60 text-white lg:hidden"
          >
            {open ? (
              <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav
          aria-label="Mobile Navigation"
          className="absolute inset-x-0 top-full flex flex-col rounded-3xl bg-indigo-bar/95 backdrop-blur-md px-6 py-4 shadow-2xl border border-white/10 lg:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-between border-b border-white/10 py-3 font-display text-lg font-medium text-white hover:text-lilac last:border-0"
            >
              <span>{link.label}</span>
              {link.id === active && <span className="size-2 rounded-full bg-lilac" />}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-white font-display text-sm font-semibold text-ink hover:bg-lilac transition-colors"
          >
            Get In Touch
          </Link>
        </nav>
      )}
    </header>
  );
}
