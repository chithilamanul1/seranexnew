"use client";
import React, { useState, useEffect } from 'react';
import { Header } from '../../components/design/Header';
import { PageIntro } from '../../components/design/PageIntro';
import { ContactCta } from '../../components/design/ContactCta';
import { SiteFooter } from '../../components/design/SiteFooter';
import { WhatsAppButton } from '../../components/design/WhatsAppButton';
import { manualProjects } from '../../constants';

const clientNames = [
  'Sri Ganesh Exports',
  'Gammalu Ceylon Foods',
  'Lorry Lanka',
  'Airport Taxis',
  'RoadHouse Cafe',
  'Dinindu Caterers',
  'Dinindu Gardens',
  'AB Cloud',
  'ShopBag',
];

export default function OurWorkClient() {
  const [projects, setProjects] = useState(manualProjects);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoadingDb, setIsLoadingDb] = useState(false);

  // Sync projects from MongoDB
  useEffect(() => {
    let isMounted = true;
    async function fetchFromDb() {
      setIsLoadingDb(true);
      try {
        const res = await fetch('/api/portfolio');
        if (res.ok) {
          const dbItems = await res.json();
          if (isMounted && Array.isArray(dbItems) && dbItems.length > 0) {
            const normalizedDb = dbItems.map((item, idx) => ({
              id: item._id || item.id || `db-${idx}`,
              title: item.title || item.name || 'Project',
              category: item.category || 'Custom Software',
              summary: item.summary || item.description || 'Custom software and web platform built by Seranex.',
              image: item.image || '/design/projects/kapeetours.webp',
              link: item.link ? (item.link.startsWith('http') ? item.link : `https://${item.link}`) : '#',
              domain: item.domain || (item.link ? item.link.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'seranex.lk'),
            }));

            const existingLinks = new Set(normalizedDb.map((p) => p.link));
            const filteredManual = manualProjects.filter((p) => !existingLinks.has(p.link));
            setProjects([...normalizedDb, ...filteredManual]);
          }
        }
      } catch (err) {
        console.warn('Using local portfolio catalog.', err);
      } finally {
        if (isMounted) setIsLoadingDb(false);
      }
    }

    fetchFromDb();
    return () => {
      isMounted = false;
    };
  }, []);

  // Compute categories
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const featured = filteredProjects[0];
  const rest = filteredProjects.slice(1);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-ink font-body text-white selection:bg-lilac selection:text-ink">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12">
        <Header active="work" />

        <main>
          {/* Hero Section */}
          <PageIntro
            title="Our Work"
            intro="Recently completed projects for businesses across travel, landscaping, transport and technology."
            coil="hero"
          >
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 pt-2" role="group" aria-label="Filter by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-11 whitespace-nowrap rounded-full px-5 text-sm font-medium transition-colors duration-150 ease-strong ${
                    selectedCategory === cat
                      ? 'border border-white bg-white text-ink font-semibold'
                      : 'border border-white/40 text-white hover:border-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
              {isLoadingDb && (
                <span className="self-center text-xs text-lilac animate-pulse ml-2">Syncing with MongoDB...</span>
              )}
            </div>
          </PageIntro>

          {/* Featured Top Card */}
          {featured && (
            <a
              href={featured.link}
              target="_blank"
              rel="noreferrer"
              className="group grid gap-6 border-t border-line py-10 lg:grid-cols-[7fr_4fr] lg:gap-12 lg:py-14"
            >
              <span className="block overflow-hidden rounded-3xl bg-[#080424] border border-line">
                <img
                  src={featured.image}
                  alt={`${featured.title} - Seranex Lanka`}
                  width={960}
                  height={600}
                  priority="true"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-strong group-hover:scale-105 lg:aspect-[16/10]"
                />
              </span>
              <span className="flex flex-col lg:justify-end">
                <span className="text-base text-lilac">{featured.category}</span>
                <span className="mt-2 font-display text-4xl font-semibold tracking-[-0.04em] text-white group-hover:text-lilac transition-colors md:text-6xl">
                  {featured.title}
                </span>
                <span className="mt-4 max-w-md text-lg leading-relaxed text-white/90">
                  {featured.summary || 'Custom software and web platform built by Seranex.'}
                </span>
                <span className="mt-6 flex items-center gap-2 font-display text-sm font-medium text-white group-hover:text-lilac">
                  {featured.domain}
                  <svg width="16" height="16" className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </span>
            </a>
          )}

          {/* 3-Column Projects Grid */}
          {rest.length > 0 && (
            <ul className="grid gap-x-6 gap-y-12 border-t border-line py-10 md:grid-cols-2 lg:grid-cols-3 lg:py-14">
              {rest.map((project, index) => (
                <li key={project.id || index} className="flex">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex w-full flex-col"
                  >
                    <span className="block overflow-hidden rounded-3xl bg-[#080424] border border-line">
                      <img
                        src={project.image}
                        alt={`${project.title} - Seranex Lanka`}
                        width={480}
                        height={360}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-strong group-hover:scale-105"
                      />
                    </span>
                    <span className="mt-5 text-sm text-lilac">{project.category}</span>
                    <span className="mt-1 font-display text-2xl md:text-3xl font-semibold tracking-[-0.04em] text-white group-hover:text-lilac transition-colors">
                      {project.title}
                    </span>
                    <span className="mb-5 mt-3 text-base leading-relaxed text-mist">
                      {project.summary || 'Custom software and web platform built by Seranex.'}
                    </span>
                    <span className="mt-auto flex items-center gap-2 font-display text-sm font-medium text-white group-hover:text-lilac">
                      {project.domain}
                      <svg width="16" height="16" className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}

          {filteredProjects.length === 0 && (
            <div className="py-24 text-center">
              <p className="font-display text-lg text-mist">No projects found in this category.</p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="mt-4 rounded-full border border-line px-6 py-2.5 font-display text-sm text-white hover:bg-white/10"
              >
                View All Projects
              </button>
            </div>
          )}

          {/* Businesses We've Worked With Section */}
          <section className="border-t border-line py-12 md:py-16">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl text-white">
              Businesses we’ve worked with
            </h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 md:grid-cols-3">
              {clientNames.map((name) => (
                <li key={name} className="border-t border-line py-4 text-base text-white/90 md:text-lg">
                  {name}
                </li>
              ))}
            </ul>
          </section>

          {/* Contact CTA */}
          <ContactCta title="Your project could be next" />
        </main>

        <SiteFooter />
      </div>

      <WhatsAppButton />
    </div>
  );
}
