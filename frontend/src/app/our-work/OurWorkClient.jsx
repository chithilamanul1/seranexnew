"use client";
import React, { useState, useEffect } from 'react';
import { Header } from '../../components/design/Header';
import { PageIntro } from '../../components/design/PageIntro';
import { ContactCta } from '../../components/design/ContactCta';
import { SiteFooter } from '../../components/design/SiteFooter';
import { WhatsAppButton } from '../../components/design/WhatsAppButton';
import { manualProjects } from '../../constants';

export default function OurWorkClient() {
  const [projects, setProjects] = useState(manualProjects);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoadingDb, setIsLoadingDb] = useState(false);

  // Fetch MongoDB projects from /api/portfolio
  useEffect(() => {
    let isMounted = true;
    async function fetchFromDb() {
      setIsLoadingDb(true);
      try {
        const res = await fetch('/api/portfolio');
        if (res.ok) {
          const dbItems = await res.json();
          if (isMounted && Array.isArray(dbItems) && dbItems.length > 0) {
            // Normalize MongoDB items
            const normalizedDb = dbItems.map((item, idx) => ({
              id: item._id || item.id || `db-${idx}`,
              title: item.title || item.name || 'Project',
              category: item.category || 'Custom Software',
              image: item.image || '/design/projects/kapeetours.webp',
              link: item.link ? (item.link.startsWith('http') ? item.link : `https://${item.link}`) : '#',
              domain: item.domain || (item.link ? item.link.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'seranex.lk'),
            }));

            // Merge with existing manual projects (avoid duplicate links)
            const existingLinks = new Set(normalizedDb.map(p => p.link));
            const filteredManual = manualProjects.filter(p => !existingLinks.has(p.link));
            setProjects([...normalizedDb, ...filteredManual]);
          }
        }
      } catch (err) {
        console.warn('MongoDB portfolio fetch notice: Using local portfolio catalog.', err);
      } finally {
        if (isMounted) setIsLoadingDb(false);
      }
    }

    fetchFromDb();
    return () => { isMounted = false; };
  }, []);

  // Compute categories
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-ink font-body text-white selection:bg-lilac selection:text-ink">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12">
        <Header active="work" />

        <main>
          {/* Hero Section */}
          <PageIntro
            title="Our Work & Case Studies"
            intro="Explore how Seranex helps ambitious businesses in Sri Lanka and worldwide eliminate operational friction, automate work, and build high-converting digital platforms."
            coil="hero"
          >
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-5 py-2 font-display text-xs sm:text-sm font-medium transition-all duration-200 ${
                    selectedCategory === cat
                      ? 'bg-lilac text-ink shadow-lg shadow-lilac/20 font-semibold'
                      : 'border border-line bg-white/5 text-mist hover:border-white/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </PageIntro>

          {/* Projects Grid */}
          <section className="py-12 md:py-16">
            <div className="mb-8 flex items-center justify-between border-b border-line pb-4">
              <span className="font-display text-sm font-medium text-mist uppercase tracking-wider">
                Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
              </span>
              {isLoadingDb && (
                <span className="text-xs text-lilac animate-pulse">Syncing with MongoDB...</span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {filteredProjects.map((project, idx) => (
                <article
                  key={project.id || idx}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-line bg-[#080424] p-6 sm:p-8 transition-all duration-300 hover:border-lilac/50 hover:shadow-2xl hover:shadow-lilac/10"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <span className="inline-block rounded-full bg-white/10 px-3 py-1 font-display text-xs font-semibold text-lilac">
                        {project.category}
                      </span>
                      <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:text-lilac transition-colors">
                        {project.title}
                      </h2>
                      {project.domain && (
                        <p className="mt-1 font-mono text-xs text-mist">{project.domain}</p>
                      )}
                    </div>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title}`}
                      className="grid size-12 shrink-0 place-items-center rounded-full border border-line bg-white/5 text-white transition-all duration-200 group-hover:scale-110 group-hover:bg-lilac group-hover:text-ink group-hover:border-lilac"
                    >
                      <svg className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  </div>

                  {/* Project Mockup Image */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#03001a] border border-line/60"
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} - Website & Software by Seranex Lanka`}
                      width={720}
                      height={450}
                      loading={idx < 4 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-strong group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </a>
                </article>
              ))}
            </div>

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
          </section>

          {/* Contact Call to Action */}
          <ContactCta
            title="Have a project in mind?"
            text="Let's build a bespoke digital solution, web app, or AI Digital Staff tailored to your business goals."
          />
        </main>

        <SiteFooter />
      </div>

      <WhatsAppButton />
    </div>
  );
}
