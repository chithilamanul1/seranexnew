"use client";
import React from 'react';
import Link from 'next/link';
import { SocialIcon } from './SocialIcon';

const contact = {
  email: 'info@seranex.lk',
  phone: '+94 72 838 2638',
  phoneHref: 'tel:+94728382638',
  whatsappHref: 'https://wa.me/94728382638',
  address: 'No. 20 A, Amuna Rd, Seeduwa',
};

const socials = [
  { name: 'Facebook', href: 'https://www.facebook.com/seranex.lk/' },
  { name: 'Instagram', href: 'https://www.instagram.com/seranex.lk/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/seranex-lanka/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@seranex.lk' },
];

const groups = [
  {
    title: 'Services',
    links: [
      { label: 'Web Design', href: '/services#web-design' },
      { label: 'Software', href: '/services#software' },
      { label: 'AI Agents', href: '/services#ai-agents' },
      { label: 'Digital Marketing', href: '/services#digital-marketing' },
      { label: 'Graphic Designing', href: '/services#graphic-designing' },
    ],
  },
  {
    title: 'Seranex',
    links: [
      { label: 'Company', href: '/company' },
      { label: 'Our Work', href: '/our-work' },
      { label: 'News', href: '/news' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

const linkClass =
  'inline-flex min-h-11 items-center gap-1.5 text-base text-mist transition-colors duration-150 ease-strong hover:text-white md:min-h-9';

const legalClass =
  'inline-flex min-h-11 items-center whitespace-nowrap text-mist transition-colors duration-150 ease-strong hover:text-white';

export function SiteFooter() {
  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="pb-28 pt-20 md:pb-8 md:pt-28 text-white border-t border-line">
      {/* Top section: massive email & direct channels */}
      <address className="grid gap-8 not-italic lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
        <div className="min-w-0">
          <p className="text-base text-mist md:text-lg">Have a problem worth solving? Write to us.</p>
          <a
            href={`mailto:${contact.email}`}
            className="mt-2 inline-block whitespace-nowrap font-display text-[9vw] font-semibold leading-[1.2] tracking-[-0.045em] text-white hover:text-lilac transition-colors duration-150 ease-strong md:text-[clamp(3rem,6vw,5.5rem)]"
          >
            {contact.email}
          </a>
        </div>
        <div className="flex flex-col items-start lg:pb-3">
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 items-center gap-2 font-display text-lg font-medium text-white hover:text-lilac transition-colors duration-150 ease-strong"
          >
            <span>{contact.phone}</span>
            <span className="font-body text-sm font-normal text-mist">WhatsApp</span>
          </a>
          <p className="text-base text-mist">{contact.address}</p>
        </div>
      </address>

      {/* Middle section: brand bio & navigation links */}
      <div className="mt-14 grid gap-12 border-t border-line pt-12 md:mt-20 md:pt-14 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="max-w-sm">
          <Link href="/" className="flex items-center gap-2.5 group">
            <img
              src="/design/seranex-mark.webp"
              alt="Seranex"
              width={40}
              height={40}
              className="h-10 w-auto transition-transform group-hover:scale-105"
            />
            <span className="font-display text-2xl font-bold tracking-[-0.03em] text-white">
              Seranex
            </span>
          </Link>
          <p className="mt-4 text-base leading-relaxed text-mist">
            Custom software and AI Digital Staff, built in Sri Lanka to help teams work with more clarity.
          </p>
          <p className="mt-6 text-sm leading-relaxed text-white/90">
            Rated 5.0 on Google. Top rated on Sortlist and verified on Clutch.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {groups.map((group) => (
            <nav key={group.title} aria-label={`Footer: ${group.title}`}>
              <h2 className="font-display text-base font-semibold text-white">{group.title}</h2>
              <ul className="mt-3 space-y-1">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 sm:col-span-1">
            <h2 className="font-display text-base font-semibold text-white">Follow</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 sm:grid-cols-1 space-y-1">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`${linkClass} group`}
                  >
                    <SocialIcon name={social.name} className="w-4 h-4 shrink-0 text-mist transition-colors group-hover:text-lilac" />
                    <span>{social.name}</span>
                    <svg width="14" height="14" className="w-3.5 h-3.5 shrink-0 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar: copyright, legal links, back to top */}
      <div className="mt-12 flex flex-col gap-3 border-t border-line pt-5 text-sm text-mist md:mt-16 lg:flex-row lg:items-center lg:justify-between lg:pr-20">
        <p>© 2026 Seranex Lanka Private Limited</p>
        <div className="flex flex-wrap items-center gap-x-6">
          <Link href="/privacy" className={legalClass}>
            Privacy Policy
          </Link>
          <Link href="/terms" className={legalClass}>
            Terms &amp; Conditions
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            className={`${legalClass} gap-1.5 cursor-pointer`}
          >
            <span>Back to top</span>
            <svg width="16" height="16" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
