"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Header } from '../components/design/Header';
import { SiteFooter } from '../components/design/SiteFooter';
import { ContactCta } from '../components/design/ContactCta';
import { WhatsAppButton } from '../components/design/WhatsAppButton';
import { Coil } from '../components/design/Coil';
import { Sparkle } from '../components/design/Sparkle';
import { CircleLink } from '../components/design/CircleLink';
import { Reveal } from '../components/design/Reveal';
import { SocialIcon } from '../components/design/SocialIcon';

const stats = [
  { value: '4+', label: 'Years' },
  { value: '20+', label: 'Projects' },
  { value: '5+', label: 'Partners' },
  { value: '10+', label: 'Experts' },
];

const serviceCards = [
  {
    name: 'Web Design',
    section: 'web-design',
    image: '/design/service-web-design.webp',
    focus: '60% 40%',
  },
  {
    name: 'Software',
    section: 'software',
    image: '/design/service-software.webp',
    focus: '60% 30%',
  },
  {
    name: 'AI Agents',
    section: 'ai-agents',
    image: '/design/service-ai-agents.webp',
    focus: '60% 60%',
  },
  {
    name: 'Digital Marketing',
    section: 'digital-marketing',
    image: '/design/service-digital-marketing.webp',
    focus: '50% 60%',
  },
];

const moreServices = ['AI Automation', 'Graphic Designing', 'Ads', 'And Much More'];

const featuredProjects = [
  {
    name: 'Airport Taxis',
    category: 'Travel & Taxi Booking System',
    domain: 'airporttaxis.lk',
    image: '/design/project-airporttaxis.webp',
  },
  {
    name: 'Dinidu Gardens',
    category: 'E-commerce Plant & Garden Nursery',
    domain: 'dinidugardens.com',
    image: '/design/project-dinidugardens.webp',
  },
  {
    name: 'Kapee Tours',
    category: 'Sri Lanka Inbound Tour Agency',
    domain: 'kapeetours.com',
    image: '/design/project-kapeetours.webp',
  },
  {
    name: 'Riyon Labs',
    category: 'AI Software & Automation Platform',
    domain: 'riyonlabs.com',
    image: '/design/project-riyonlabs.webp',
  },
];

const processSteps = [
  {
    title: 'Job Card Creation',
    text: 'We initiate the project with a detailed job card outlining deliverables, timelines, and responsibilities.',
  },
  {
    title: 'Information Gathering',
    text: 'We collaborate with you to understand your brand, goals, audience, and technical requirements.',
  },
  {
    title: 'Sitemap & Scope Approval',
    text: 'A clear sitemap and list of functional requirements are prepared and approved to define project scope.',
  },
  {
    title: 'UI Design & Approval',
    text: 'Custom user interface designs are created and reviewed for visual appeal, UX flow, and brand alignment.',
  },
  {
    title: 'Content Write-Up & Approval',
    text: 'Website content is written or refined to ensure clarity, SEO alignment, and consistency with your brand.',
  },
  {
    title: 'Development & Test Link',
    text: 'We build the website and provide a test link (UAT) for you to review functionality, layout, and content.',
  },
  {
    title: 'QA Testing & UAT Approval',
    text: 'Thorough quality assurance testing is conducted across devices and browsers before final approval.',
  },
  {
    title: 'Final Deployment (Go Live)',
    text: 'Once approved, we launch the site on your live server ensuring everything runs smoothly and securely.',
  },
];

const clientLogos = [
  { name: 'Airport Taxis', logo: '/design/client-airporttaxis.webp' },
  { name: 'Dinidu Gardens', logo: '/design/client-dinidugardens.webp' },
  { name: 'Kapee Tours', logo: '/design/client-kapeetours.webp' },
  { name: 'AB Cloud', logo: '/design/client-abcloud.webp' },
  { name: 'Dinidu Caterers', logo: '/design/client-diniducaterers.webp' },
  { name: 'Gammalu', logo: '/design/client-gammalu.webp' },
  { name: 'Roadhouse', logo: '/design/client-roadhouse.webp' },
  { name: 'Shopbag', logo: '/design/client-shopbag.webp' },
  { name: 'Sri Ganesh', logo: '/design/client-sriganesh.webp' },
];

const socials = [
  { name: 'Facebook', href: 'https://www.facebook.com/seranex.lk/' },
  { name: 'Instagram', href: 'https://www.instagram.com/seranex.lk/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/seranex-lanka/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@seranex.lk' },
];

export default function HomeClient() {
  const [activeProject, setActiveProject] = useState(0);

  return (
    <div id="page-top" className="min-h-screen w-full overflow-x-clip bg-ink font-body text-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <Header active="home" />

        <main>
          {/* Hero Section with Floating 3D Coil */}
          <section className="relative pt-24 sm:pt-32 md:pt-20">
            <Coil
              shape="hero"
              className="right-[-12%] top-4 w-[64%] sm:w-[52%] md:left-0 md:right-auto md:top-8 md:w-[36%]"
            />
            <div className="relative md:pl-[9%]">
              <Sparkle className="mb-2 h-5 w-16 md:h-6 md:w-20" />
              <h1 className="font-display text-[10.6vw] font-semibold leading-[1.08] tracking-[-0.045em] md:text-[8.2vw] 2xl:text-[8rem]">
                <span className="block whitespace-nowrap">Smart Software</span>
                <span className="block whitespace-nowrap">&amp; AI Agents Built</span>
                <span className="block whitespace-nowrap md:pl-[14.5vw] 2xl:pl-56 text-lilac">for Your Business.</span>
              </h1>
              <div className="mt-6 flex flex-col items-start gap-8 md:mt-5 md:pl-[14.5vw] 2xl:pl-56">
                <p className="max-w-[30rem] text-base leading-relaxed text-white/90 md:pl-1 md:text-lg">
                  We build custom software that does the hard work for you. Trusted by top brands to save time, reduce
                  mistakes, and deliver results fast.
                </p>
                <CircleLink
                  href="/contact"
                  className="md:absolute md:bottom-20 md:left-[9%] md:size-24 lg:bottom-20 lg:size-32 xl:bottom-24"
                >
                  Get Started
                </CircleLink>
              </div>
            </div>
          </section>

          {/* Contact Bar & Social Quick-Chips */}
          <div className="mt-14 flex flex-col gap-6 border-b border-line pb-10 md:mt-20 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {/* Email Chip */}
              <a
                href="mailto:info@seranex.lk"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-lilac/60 hover:bg-white/[0.08] hover:text-white hover:shadow-[0_4px_20px_rgba(189,147,249,0.2)]"
              >
                <span className="grid w-6 h-6 shrink-0 place-items-center rounded-full bg-lilac/10 text-lilac group-hover:bg-lilac group-hover:text-ink transition-colors">
                  <svg width="14" height="14" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <span className="font-display">info@seranex.lk</span>
              </a>

              {/* WhatsApp / Phone Chip */}
              <a
                href="https://wa.me/94728382638"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-white/[0.08] hover:text-white hover:shadow-[0_4px_20px_rgba(52,211,153,0.2)]"
              >
                <span className="relative flex w-2.5 h-2.5 shrink-0 items-center justify-center">
                  <span className="absolute inline-flex w-full h-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
                </span>
                <span className="font-display">+94 72 838 2638</span>
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-400 border border-emerald-500/20">
                  WhatsApp
                </span>
              </a>
            </div>

            {/* Social Pills with Icons */}
            <ul className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Seranex on ${social.name}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-white/80 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-lilac/60 hover:bg-white/[0.08] hover:text-white hover:shadow-[0_4px_16px_rgba(189,147,249,0.25)] active:translate-y-0"
                  >
                    <SocialIcon name={social.name} className="w-3.5 h-3.5 shrink-0 text-mist transition-colors group-hover:text-lilac" />
                    <span>{social.name}</span>
                    <span className="text-[10px] text-mist transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lilac">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Animated Stats Bar */}
          <dl className="grid grid-cols-2 gap-y-8 border-b border-line py-10 md:grid-cols-4">
            {stats.map((stat, idx) => (
              <Reveal key={stat.label} index={idx} className="flex flex-col-reverse gap-1 lg:flex-row-reverse lg:items-baseline lg:justify-end lg:gap-3">
                <dt className="text-base text-mist lg:text-lg">{stat.label}</dt>
                <dd className="font-display text-5xl font-semibold tracking-[-0.04em] lg:text-6xl text-white">
                  {stat.value}
                </dd>
              </Reveal>
            ))}
          </dl>

          {/* Services Section */}
          <section id="services" className="scroll-mt-6 border-b border-line py-12 md:py-16">
            <h2 className="sr-only">Services</h2>
            <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {serviceCards.map((card, index) => (
                <Reveal as="li" key={card.name} index={index}>
                  <Link
                    href={`/services#${card.section}`}
                    className="group relative grid aspect-[3/4] grid-rows-[1fr_auto_auto_auto_1fr] justify-items-center overflow-hidden rounded-3xl text-center transition-transform duration-200 ease-strong hover:-translate-y-1 active:scale-[0.98] lg:aspect-[5/6] border border-line bg-indigo-bar/30"
                  >
                    <img
                      src={card.image}
                      alt={card.name}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-strong group-hover:scale-105"
                      style={{ objectPosition: card.focus }}
                    />
                    <span className="absolute inset-0 bg-ink/60 transition-opacity duration-300 group-hover:bg-ink/40" />
                    <span className="absolute inset-0 bg-gradient-to-t from-violet-brand/80 from-10% to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative row-start-2 text-base font-medium sm:text-lg text-white/80">
                      0{index + 1}
                    </span>
                    <span className="relative row-start-3 mt-1 grid h-[2.2em] place-items-center font-display text-[24px] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-3xl lg:text-[32px] xl:text-[38px] text-white">
                      <span>{card.name}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="relative row-start-4 mt-3 text-xl transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
            <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-1 sm:gap-x-5 lg:grid-cols-4">
              {moreServices.map((name) => (
                <li key={name}>
                  <Link
                    href="/services"
                    className="flex min-h-11 items-center justify-center text-center font-display text-base font-medium text-mist transition-colors duration-150 ease-strong hover:text-white sm:text-lg"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* About / Digital Marketing Section with 3D Coil */}
          <section id="company" className="relative scroll-mt-6 py-20 md:py-28">
            <Coil
              shape="about"
              className="bottom-6 right-[-14%] w-[72%] sm:w-[56%] md:bottom-auto md:right-[2%] md:top-60 md:w-[44%] lg:right-[6%] lg:w-[42%] xl:top-64"
            />
            <div className="relative md:pl-[8%] xl:pl-[14%]">
              <Sparkle className="mb-4 h-5 w-16" />
              <h2 className="font-display text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                All In One <br />
                Digital Marketing
              </h2>
              <Reveal className="mt-8 max-w-[21em] font-display text-2xl font-semibold leading-[1.25] tracking-[-0.03em] sm:text-3xl lg:text-[34px] text-lilac">
                <p>We help people find your brand, then turn casual scrollers into loyal customers.</p>
              </Reveal>
              <div className="mt-10 flex flex-col items-start gap-10 md:mt-12 md:flex-row md:gap-12">
                <div className="max-w-[21rem] text-base leading-relaxed text-white/90 md:w-[21rem]">
                  <p>
                    Search, social media and paid ads are planned together by one team in Sri Lanka, so your brand shows up
                    where your customers already are.
                  </p>
                </div>
                <CircleLink href="/company">More About Us</CircleLink>
              </div>
            </div>
          </section>

          {/* Recently Completed Projects Section with Hover Preview */}
          <section id="work" className="scroll-mt-6 pb-20 pt-6 md:pb-28 lg:pt-16">
            <h2 className="pb-8 font-display text-lg font-medium text-mist">Recently Completed Projects</h2>
            <ul className="border-b border-line">
              {featuredProjects.map((project, index) => {
                const isActive = index === activeProject;
                return (
                  <Reveal
                    as="li"
                    key={project.name}
                    index={index}
                    className={`relative border-t border-line ${isActive ? 'z-10' : ''}`}
                    onMouseEnter={() => setActiveProject(index)}
                    onFocus={() => setActiveProject(index)}
                  >
                    <a
                      href={`https://${project.domain}`}
                      target="_blank"
                      rel="noreferrer"
                      className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-5 py-7 sm:grid-cols-[180px_1fr_auto] sm:gap-x-8 lg:min-h-36 lg:grid-cols-[200px_1fr_auto] lg:gap-x-4 xl:grid-cols-[260px_1fr_auto] group"
                    >
                      <img
                        src={project.image}
                        alt={project.name}
                        width={720}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        className="col-span-2 aspect-[4/3] w-full rounded-3xl object-cover sm:col-span-1 sm:row-span-2 sm:aspect-square lg:hidden"
                      />
                      <span className="order-2 col-span-2 -mt-3 text-[15px] sm:order-none sm:col-span-1 sm:col-start-2 sm:row-start-2 sm:mt-0 sm:self-start lg:col-start-1 lg:row-start-1 lg:self-center">
                        <span className="block font-display font-medium text-white">{project.category}</span>
                        <span className="mt-1 block text-mist">{project.domain}</span>
                      </span>
                      <span className="font-display text-3xl font-semibold tracking-[-0.04em] sm:col-start-2 sm:row-start-1 sm:self-end sm:text-4xl lg:self-center lg:text-[40px] xl:text-[52px] group-hover:text-lilac transition-colors">
                        {project.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`text-2xl transition-transform duration-200 ease-strong sm:col-start-3 sm:row-start-1 ${
                          isActive ? 'lg:translate-x-1 text-lilac' : 'text-mist'
                        }`}
                      >
                        →
                      </span>
                    </a>
                    <img
                      src={project.image}
                      alt=""
                      width={720}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      className={`pointer-events-none absolute left-[60%] top-1/2 hidden w-64 -translate-y-1/2 rounded-3xl transition-all duration-300 ease-strong lg:block xl:w-72 shadow-2xl border border-line ${
                        isActive ? 'scale-100 opacity-100 translate-y-[-50%]' : 'scale-95 opacity-0 translate-y-[-48%]'
                      }`}
                    />
                  </Reveal>
                );
              })}
            </ul>
            <div className="mt-8">
              <Link
                href="/our-work"
                className="flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-white px-7 font-display text-sm font-medium transition-colors duration-150 ease-strong hover:bg-white hover:text-ink sm:inline-flex"
              >
                View All Our Work
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>

          {/* Process Section with Staggered Reveal */}
          <section className="pb-20 md:pb-28">
            <h2 className="font-display text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Our Process
            </h2>
            <ol className="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-2 md:mt-14 md:gap-y-12 lg:grid-cols-4">
              {processSteps.map((step, index) => (
                <Reveal
                  as="li"
                  key={step.title}
                  index={index}
                  className="grid grid-cols-[3rem_1fr] border-t border-line pt-5 sm:row-span-3 sm:grid-cols-1 sm:grid-rows-subgrid sm:gap-y-0"
                >
                  <span className="row-span-2 font-display text-xl font-medium text-lilac sm:row-span-1 sm:pb-6 sm:text-2xl">
                    {index + 1}
                  </span>
                  <h3 className="font-display text-lg font-semibold leading-snug tracking-[-0.02em] xl:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-mist lg:pr-4">{step.text}</p>
                </Reveal>
              ))}
            </ol>
          </section>

          {/* Client Logos Grid with Real WebP Logos */}
          <section aria-label="Clients" className="border-t border-line py-12">
            <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
              {clientLogos.map((client, idx) => (
                <Reveal as="li" key={client.name} index={idx} className="flex items-center justify-center">
                  <img
                    src={client.logo}
                    alt={client.name}
                    width={140}
                    height={50}
                    loading="lazy"
                    decoding="async"
                    className="h-9 w-auto max-w-[140px] object-contain opacity-70 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'inline';
                    }}
                  />
                  <span style={{ display: 'none' }} className="font-display text-lg font-medium text-mist">
                    {client.name}
                  </span>
                </Reveal>
              ))}
            </ul>
          </section>

          {/* News & Careers 2-Column Section */}
          <div className="grid border-t border-line md:grid-cols-2">
            <section className="scroll-mt-6 border-line py-10 md:py-14 md:pr-10">
              <Link href="/news" className="group flex items-center justify-between gap-6">
                <span>
                  <h2 className="font-display text-3xl font-semibold tracking-[-0.04em] lg:text-4xl group-hover:text-lilac transition-colors">
                    News
                  </h2>
                  <span className="mt-2 block max-w-sm text-base text-mist">
                    Read the latest from Seranex Lanka.
                  </span>
                </span>
                <span aria-hidden="true" className="text-3xl transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </section>

            <section className="scroll-mt-6 border-line py-10 border-t md:border-t-0 md:border-l md:py-14 md:pl-10">
              <a
                href="https://www.seranex.lk/careers"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-6"
              >
                <span>
                  <h2 className="font-display text-3xl font-semibold tracking-[-0.04em] lg:text-4xl group-hover:text-lilac transition-colors">
                    Careers
                  </h2>
                  <span className="mt-2 block max-w-sm text-base text-mist">
                    See what it is like to work with us.
                  </span>
                </span>
                <span aria-hidden="true" className="text-3xl transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </section>
          </div>

          <ContactCta title="Tell us about your problem" />
        </main>

        <SiteFooter />
      </div>

      <WhatsAppButton />
    </div>
  );
}
