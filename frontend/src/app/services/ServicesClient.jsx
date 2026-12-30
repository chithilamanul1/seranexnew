"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Header } from '../../components/design/Header';
import { PageIntro } from '../../components/design/PageIntro';
import { SiteFooter } from '../../components/design/SiteFooter';
import { ContactCta } from '../../components/design/ContactCta';
import { WhatsAppButton } from '../../components/design/WhatsAppButton';

const services = [
  { id: 'web-design', name: 'Web Design' },
  { id: 'software', name: 'Software' },
  { id: 'ai-agents', name: 'AI Agents' },
  { id: 'ai-automation', name: 'AI Automation' },
  { id: 'digital-marketing', name: 'Digital Marketing' },
  { id: 'ads', name: 'Ads' },
  { id: 'graphic-designing', name: 'Graphic Designing' },
];

const sites = [
  'Business websites',
  'eCommerce platforms',
  'Booking systems',
  'Portfolio sites',
  'Bespoke digital solutions',
];

const aiTasks = ['Customer support', 'Invoicing', 'Data entry'];

const marketingItems = [
  {
    name: 'Search engine optimization',
    text: 'Better visibility, stronger technical performance and content written to rank, so the right people find you organically.',
  },
  {
    name: 'Social media marketing',
    text: 'Campaigns that turn casual scrollers into loyal customers and put your brand at the centre of the conversation.',
  },
  {
    name: 'Reports & analysis',
    text: 'Raw data turned into insights you can act on, so you understand how people behave and can refine your strategy.',
  },
];

const adItems = [
  { name: 'Google paid search', text: 'Highly targeted pay-per-click campaigns, built to drive conversions.' },
  { name: 'Google Display Ads', text: 'Display campaigns managed to get the most from what you spend.' },
];

function TalkLink({ service, onLight = false }) {
  const href = `https://wa.me/94728382638?text=${encodeURIComponent(`Hi Seranex, I'd like to talk about ${service}.`)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Ask about ${service} on WhatsApp`}
      className={`group inline-flex min-h-12 items-center gap-3 whitespace-nowrap rounded-full border px-6 py-3 font-display text-[15px] font-medium leading-none transition-colors duration-150 ease-strong ${
        onLight ? 'border-ink hover:bg-ink hover:text-white' : 'border-white hover:bg-white hover:text-ink'
      }`}
    >
      Ask on WhatsApp
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
    </a>
  );
}

function ServiceTitle({ children }) {
  return (
    <h2 className="font-display text-[clamp(2.375rem,10.5vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.045em] md:text-[clamp(4rem,6.8vw,6.25rem)]">
      {children}
    </h2>
  );
}

export default function ServicesClient() {
  const barRef = useRef(null);
  const [active, setActive] = useState('web-design');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const reading = entries.find((entry) => entry.isIntersecting);
        if (reading) setActive(reading.target.id);
      },
      { rootMargin: '-25% 0px -70% 0px' }
    );
    services.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div id="page-top" className="min-h-screen w-full overflow-x-clip bg-ink font-body text-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <Header active="services" />

        <main>
          <PageIntro
            title="What We Offer"
            intro="Websites, custom software, AI agents and digital marketing from one team in Sri Lanka, built to remove inefficiencies and improve how your business runs."
          />

          {/* Sticky Service Navigation Bar */}
          <nav
            ref={barRef}
            aria-label="Services on this page"
            className="sticky top-0 z-20 -mx-5 overflow-x-auto border-y border-line bg-ink/95 backdrop-blur-md px-5 [scrollbar-width:none] md:-mx-10 md:px-10 [&::-webkit-scrollbar]:hidden"
          >
            <ul className="flex w-max gap-7 xl:w-full xl:justify-between">
              {services.map(({ id, name }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById(id);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`flex h-14 items-center whitespace-nowrap font-display text-[15px] font-medium transition-colors duration-150 ease-strong ${
                      id === active ? 'text-lilac border-b-2 border-lilac' : 'text-mist hover:text-white'
                    }`}
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Web Design Section */}
          <section id="web-design" className="scroll-mt-14 py-16 md:py-28">
            <ServiceTitle>Web Design</ServiceTitle>
            <div className="mt-8 grid gap-10 md:mt-14 lg:grid-cols-12 lg:gap-x-5">
              <img
                src="https://cdn.magicpatterns.com/patterns/generated-images/60f9216f-5647-4d1f-b071-17918de11e01.jpg"
                width={928}
                height={1152}
                alt="Web design illustration"
                decoding="async"
                className="aspect-[4/3] w-full rounded-3xl object-cover object-[60%_40%] grayscale lg:col-span-5 lg:aspect-auto lg:h-full"
              />
              <div className="lg:col-span-7 lg:pl-10">
                <p className="max-w-[24em] font-display text-2xl font-semibold leading-[1.25] tracking-[-0.03em] sm:text-3xl text-white">
                  We learn your brand, your audience and your industry, then design a site that turns visitors into loyal
                  customers.
                </p>
                <ul className="mt-10 border-b border-line">
                  {sites.map((site) => (
                    <li
                      key={site}
                      className="border-t border-line py-4 font-display text-[1.375rem] font-medium leading-snug tracking-[-0.03em] sm:text-3xl md:py-5 text-white/90"
                    >
                      {site}
                    </li>
                  ))}
                </ul>
                <p className="mb-8 mt-8 max-w-[36rem] text-base leading-relaxed text-mist md:text-lg">
                  Every site is mobile-first, fast to load, SEO-ready and built on clean code. It scales as your business
                  grows, with security practices that protect your data and your customers.
                </p>
                <TalkLink service="web design" />
              </div>
            </div>
          </section>

          {/* Software Section */}
          <section
            id="software"
            className="grid scroll-mt-20 overflow-hidden rounded-[2rem] bg-indigo-bar lg:min-h-[640px] lg:grid-cols-[7fr_5fr]"
          >
            <div className="flex flex-col items-start px-6 py-12 md:px-14 md:py-16">
              <ServiceTitle>Software</ServiceTitle>
              <p className="mt-8 max-w-[16em] font-display text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.035em] sm:text-4xl lg:mt-auto lg:pt-12 text-white">
                Custom software that does the hard work for you.
              </p>
              <p className="mb-8 mt-5 max-w-[34rem] text-base leading-relaxed text-white/90 md:text-lg">
                It removes operational bottlenecks, reduces errors and helps your team work with more clarity. Many companies
                pay for features they never use, so we believe in software that is simple and focused.
              </p>
              <TalkLink service="custom software" />
            </div>
            <img
              src="https://cdn.magicpatterns.com/patterns/generated-images/52b71c3c-f3f3-4c36-add8-49f5efec6f16.jpg"
              width={928}
              height={1152}
              alt="Custom software interface"
              loading="lazy"
              decoding="async"
              className="order-first aspect-[4/3] w-full object-cover object-[60%_30%] grayscale lg:order-none lg:aspect-auto lg:h-full"
            />
          </section>

          {/* AI Agents Section */}
          <section id="ai-agents" className="scroll-mt-14 py-16 md:py-28">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-5">
              <div className="lg:col-span-7 lg:pr-10">
                <ServiceTitle>AI Agents</ServiceTitle>
                <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-white/90 md:mt-8 md:text-lg">
                  We build AI Digital Staff for your business. AI agents are no longer just for tech giants: small
                  businesses use them to automate
                </p>
                <ul className="mb-10 mt-6 md:mt-10 space-y-2">
                  {aiTasks.map((task) => (
                    <li
                      key={task}
                      className="font-display text-[clamp(1.875rem,9vw,3rem)] font-semibold leading-[1.25] tracking-[-0.045em] text-lilac lg:text-[56px]"
                    >
                      {task}
                    </li>
                  ))}
                </ul>
                <TalkLink service="AI agents" />
              </div>
              <img
                src="https://cdn.magicpatterns.com/patterns/generated-images/52ed8acf-c791-4c1c-b1ea-19c4dd0fee96.jpg"
                width={928}
                height={1152}
                alt="AI agents illustration"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-3xl object-cover object-[60%_60%] grayscale lg:col-span-5 lg:aspect-[4/5]"
              />
            </div>
          </section>

          {/* AI Automation Section */}
          <section
            id="ai-automation"
            className="grid scroll-mt-14 gap-8 border-t border-line py-16 md:py-24 lg:grid-cols-12 lg:gap-x-5"
          >
            <div className="lg:col-span-7">
              <ServiceTitle>
                AI <br className="hidden lg:block" />
                Automation
              </ServiceTitle>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="mb-8 max-w-[34rem] font-display text-2xl font-semibold leading-[1.25] tracking-[-0.03em] text-white">
                Intelligent systems that remove inefficiencies, so your team saves time, makes fewer mistakes and delivers
                results fast.
              </p>
              <TalkLink service="AI automation" />
            </div>
          </section>

          {/* Digital Marketing & Ads Section */}
          <div className="rounded-[2rem] bg-white px-6 text-ink md:px-14">
            <section id="digital-marketing" className="scroll-mt-14 py-14 md:py-20">
              <ServiceTitle>Digital Marketing</ServiceTitle>
              <ul className="mb-10 mt-10 md:mt-16">
                {marketingItems.map((item) => (
                  <li
                    key={item.name}
                    className="grid gap-3 border-t border-ink/20 py-7 md:py-9 lg:grid-cols-2 lg:gap-x-10"
                  >
                    <h3 className="font-display text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.04em] sm:text-4xl text-ink">
                      {item.name}
                    </h3>
                    <p className="max-w-[34rem] text-base leading-relaxed text-ink/80 md:text-lg">{item.text}</p>
                  </li>
                ))}
              </ul>
              <TalkLink service="digital marketing" onLight />
            </section>

            <section id="ads" className="scroll-mt-14 border-t border-ink/20 py-14 md:py-20">
              <ServiceTitle>Ads</ServiceTitle>
              <div className="mb-10 mt-8 grid gap-8 md:mt-12 md:grid-cols-2 md:gap-10">
                {adItems.map((item) => (
                  <div key={item.name}>
                    <h3 className="font-display text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.04em] sm:text-4xl text-ink">
                      {item.name}
                    </h3>
                    <p className="mt-3 max-w-[28rem] text-base leading-relaxed text-ink/80 md:text-lg">{item.text}</p>
                  </div>
                ))}
              </div>
              <TalkLink service="ads" onLight />
            </section>
          </div>

          {/* Graphic Designing Section */}
          <section
            id="graphic-designing"
            className="grid scroll-mt-14 gap-8 py-16 md:py-28 lg:grid-cols-12 lg:gap-x-5"
          >
            <div className="lg:col-span-7">
              <ServiceTitle>Graphic Designing</ServiceTitle>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="mb-8 max-w-[34rem] font-display text-2xl font-semibold leading-[1.25] tracking-[-0.03em] text-white">
                Tell us what you need designed. If it isn’t on this page, ask us about that too.
              </p>
              <TalkLink service="graphic designing" />
            </div>
          </section>

          <ContactCta title="Tell us about your project" />
        </main>

        <SiteFooter />
      </div>

      <WhatsAppButton />
    </div>
  );
}
