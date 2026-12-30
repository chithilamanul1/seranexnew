"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Header } from '../../components/design/Header';
import { PageIntro } from '../../components/design/PageIntro';
import { SiteFooter } from '../../components/design/SiteFooter';
import { ContactCta } from '../../components/design/ContactCta';
import { WhatsAppButton } from '../../components/design/WhatsAppButton';
import { Coil } from '../../components/design/Coil';

const burdens = [
  'Messy processes',
  'Repeated manual work',
  'Disconnected tools',
  'Constant human fixing',
];

export default function CompanyClient() {
  const [scrolledIndex, setScrolledIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollProgress = Math.min(3, Math.floor(window.scrollY / 150));
      setScrolledIndex(scrollProgress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="page-top" className="min-h-screen w-full overflow-x-clip bg-ink font-body text-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <Header active="company" />

        <main>
          {/* Page Intro */}
          <PageIntro
            title="Founded on Freedom"
            intro="Seranex Lanka builds software that gives businesses freedom. Not the fake kind. Not “more features.” Not “digital transformation.”"
            coil="about"
          />

          {/* Left Behind - Crossed Out Burdens */}
          <section className="border-t border-line pt-14 md:pt-20">
            <h2 className="max-w-[24em] font-display text-xl font-medium leading-snug tracking-[-0.02em] sm:text-2xl lg:text-3xl text-mist">
              Real freedom comes when your business stops depending on
            </h2>
            <ul className="mt-8 font-display text-[7.2vw] font-semibold leading-[1.5] tracking-[-0.045em] md:mt-10 md:text-[clamp(3.25rem,7vw,6.5rem)] md:leading-[1.28]">
              {burdens.map((burden, index) => (
                <li key={burden} className="group cursor-default py-1">
                  <span className="relative inline-block whitespace-nowrap">
                    {burden}
                    <span
                      aria-hidden="true"
                      className="absolute -inset-x-[0.08em] top-[53%] h-[0.08em] origin-left rounded-full bg-lilac transition-transform duration-500 ease-strong scale-x-100 opacity-90"
                    />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Systems Create Clarity */}
          <section className="relative py-24 md:py-36">
            <Coil
              shape="hero"
              className="right-[-16%] top-6 w-[58%] sm:w-[46%] md:right-[1%] md:top-20 md:w-[38%] lg:w-[34%]"
            />
            <div className="relative">
              <h2 className="font-display text-[clamp(2.5rem,11vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.045em] md:text-[clamp(3.5rem,6.4vw,6rem)]">
                <span className="block">Systems create clarity.</span>
                <span className="mt-3 block md:mt-0 text-lilac">Clarity creates freedom.</span>
              </h2>
              <div className="mt-10 max-w-[34rem] space-y-5 text-base leading-relaxed text-white/90 md:mt-14 md:text-lg">
                <p>
                  We build custom intelligent software and AI digital staff that remove operational friction, reduce
                  unnecessary thinking, and help businesses run with more clarity, speed, and control.
                </p>
                <p>Because software should not make work heavier. It should remove the weight.</p>
              </div>
            </div>
          </section>

          {/* Founder Section */}
          <section className="grid gap-10 border-t border-line py-14 md:grid-cols-[5fr_6fr] md:gap-12 md:py-20 lg:gap-20">
            <div className="relative aspect-square overflow-hidden rounded-3xl md:aspect-auto md:min-h-[34rem] lg:min-h-[40rem] bg-indigo-bar border border-line">
              <img
                src="/assets/owner.jpg"
                alt="Chithila Manul - Founder & CEO of Seranex Lanka"
                width={720}
                height={900}
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-top"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'grid';
                }}
              />
              <div
                style={{ display: 'none' }}
                role="img"
                aria-label="Portrait of Chithila Manul"
                className="absolute inset-0 place-items-center bg-indigo-bar"
              >
                <span className="font-display text-8xl font-semibold tracking-[-0.05em] text-lilac">CM</span>
              </div>
            </div>

            <div className="flex min-w-0 flex-col">
              <h2 className="font-display text-[clamp(3.25rem,16.5vw,6rem)] font-semibold leading-none tracking-[-0.05em] md:text-[clamp(3.75rem,8.2vw,7.25rem)]">
                <span className="block">Chithila</span>
                <span className="block text-mist">Manul</span>
              </h2>
              <p className="mt-5 text-lg text-lilac md:text-xl font-medium">Founder &amp; CEO</p>

              <div className="mt-14 md:mt-auto md:pt-16">
                <h3 className="font-display text-xl font-medium tracking-[-0.02em] lg:text-2xl text-mist">
                  Delivering freedom to
                </h3>
                <ul className="mt-5 border-b border-line">
                  <li className="border-t border-line">
                    <Link
                      href="/our-work"
                      className="group flex min-h-16 items-center justify-between gap-4 py-4 font-display text-2xl font-semibold tracking-[-0.03em] lg:text-3xl hover:text-lilac transition-colors"
                    >
                      Our Clients
                      <span aria-hidden="true" className="text-2xl transition-transform duration-200 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </li>
                  <li className="border-t border-line">
                    <Link
                      href="/#careers"
                      className="group flex min-h-16 items-center justify-between gap-4 py-4 font-display text-2xl font-semibold tracking-[-0.03em] lg:text-3xl hover:text-lilac transition-colors"
                    >
                      Our Team
                      <span aria-hidden="true" className="text-2xl transition-transform duration-200 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </li>
                  <li className="border-t border-line flex min-h-16 items-center justify-between gap-4 py-4 font-display text-2xl font-semibold tracking-[-0.03em] lg:text-3xl text-white/80">
                    Shareholders
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Contact CTA */}
          <ContactCta title="Tell us about your problem" />
        </main>

        <SiteFooter />
      </div>

      <WhatsAppButton />
    </div>
  );
}
