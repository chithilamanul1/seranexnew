"use client";
import React from 'react';
import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-t border-line pb-20 pt-16 md:pb-12 md:pt-20 text-white">
      <div className="flex flex-col gap-8 pb-12 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <img src="/design/seranex-mark.webp" alt="Seranex" width={40} height={40} className="h-10 w-auto" />
            <span className="font-display text-2xl font-bold tracking-[-0.03em] text-white">Seranex</span>
          </Link>
          <p className="mt-5 max-w-md text-base leading-relaxed text-mist">
            Seranex Lanka is a custom software &amp; web development company in Sri Lanka building intelligent software, web applications, and AI Digital Staff that remove operational bottlenecks, reduce errors, and help teams scale with clarity.
          </p>
        </div>
        <ul className="flex flex-wrap gap-2 text-sm">
          <li className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-4 py-2">
            <span className="flex gap-0.5 text-lilac" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((n) => (
                <svg key={n} className="size-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              ))}
            </span>
            5.0 on Google
          </li>
          <li className="whitespace-nowrap rounded-full border border-white/30 px-4 py-2">
            <span className="text-mist">Top rated</span> Sortlist
          </li>
          <li className="whitespace-nowrap rounded-full border border-white/30 px-4 py-2">
            <span className="text-mist">Verified</span> Clutch
          </li>
        </ul>
      </div>

      <div className="grid gap-10 border-t border-line py-12 md:grid-cols-3 md:gap-8">
        <div className="flex flex-col items-start">
          <h2 className="font-display text-lg font-semibold text-white">Services</h2>
          <p className="mb-5 mt-3 max-w-xs text-[15px] leading-relaxed text-mist">
            Explore our custom software development and AI Digital Staff services built to remove inefficiencies and improve business operations.
          </p>
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-[15px] font-medium text-lilac transition-colors duration-150 ease-strong hover:text-white"
          >
            <span>View Services</span>
            <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </Link>
        </div>

        <div className="flex flex-col items-start">
          <h2 className="font-display text-lg font-semibold text-white">Our Work</h2>
          <p className="mb-5 mt-3 max-w-xs text-[15px] leading-relaxed text-mist">
            See how leading Sri Lankan and international businesses used Seranex to solve operational problems with custom software and web platforms.
          </p>
          <Link
            href="/our-work"
            className="inline-flex items-center gap-2 text-[15px] font-medium text-lilac transition-colors duration-150 ease-strong hover:text-white"
          >
            <span>View Our Work</span>
            <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </Link>
        </div>

        <div className="flex flex-col items-start">
          <h2 className="font-display text-lg font-semibold text-white">Contact &amp; Support</h2>
          <p className="mb-5 mt-3 max-w-xs text-[15px] leading-relaxed text-mist">
            Ready to kick off a project? Get in touch with our engineering and design team for a quick discovery call.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-[15px] font-medium text-lilac transition-colors duration-150 ease-strong hover:text-white"
          >
            <span>Get in Touch</span>
            <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </Link>
        </div>
      </div>

      <address className="grid gap-6 border-t border-line py-10 not-italic md:grid-cols-3 md:gap-8">
        <div>
          <p className="text-sm text-mist">Email</p>
          <a href="mailto:info@seranex.lk" className="mt-1 block w-fit font-display text-lg font-medium hover:text-lilac transition-colors">
            info@seranex.lk
          </a>
        </div>
        <div>
          <p className="text-sm text-mist">WhatsApp / Phone</p>
          <a
            href="https://wa.me/94728382638"
            target="_blank"
            rel="noreferrer"
            className="mt-1 block w-fit font-display text-lg font-medium hover:text-lilac transition-colors"
          >
            +94 72 838 2638
          </a>
        </div>
        <div>
          <p className="text-sm text-mist">Location</p>
          <p className="mt-1 font-display text-lg font-medium">No. 20 A, Amuna Rd, Seeduwa, Sri Lanka</p>
        </div>
      </address>

      <div className="flex flex-col gap-5 border-t border-line pt-7 text-sm text-mist lg:flex-row lg:items-center lg:justify-between">
        <p>© 2026 Seranex Lanka Private Limited. All Rights Reserved.</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href="/privacy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors">
            Terms &amp; Conditions
          </Link>
          <div className="flex gap-3">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-lilac transition-colors">
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95C18.05 21.45 22 17.19 22 12z"/></svg>
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-lilac transition-colors">
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-lilac transition-colors">
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.2a1.67 1.67 0 0 0-1.67 1.67c0 .92.75 1.67 1.67 1.67a1.67 1.67 0 0 0 1.67-1.67c0-.92-.75-1.67-1.67-1.67z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
