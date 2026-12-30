"use client";
import React, { useState } from 'react';
import { Header } from '../../components/design/Header';
import { PageIntro } from '../../components/design/PageIntro';
import { ContactCta } from '../../components/design/ContactCta';
import { SiteFooter } from '../../components/design/SiteFooter';
import { WhatsAppButton } from '../../components/design/WhatsAppButton';

const articles = [
  {
    topic: 'AI Agents',
    date: '12 May 2026',
    title: 'What an AI agent can take off your team’s plate',
    summary: 'The best first jobs are repetitive, rule-based and checked by a person anyway.',
    body: [
      'Look for work your team repeats every day: copying details between systems, answering the same questions, chasing missing information.',
      'Start with one of those jobs, keep a person approving the results, and widen the agent’s role only once you trust what you see.',
    ],
  },
  {
    topic: 'Software',
    date: '28 April 2026',
    title: 'Signs you have outgrown your spreadsheets',
    summary: 'When the file needs its own instructions, it is doing the work of software.',
    body: [
      'Two people editing different copies, formulas only one person understands and reports rebuilt by hand are the usual signs.',
      'A small custom system can replace the riskiest sheet first, without changing how the rest of the business runs.',
    ],
  },
  {
    topic: 'Marketing',
    date: '9 April 2026',
    title: 'Plan search, social and ads as one thing',
    summary: 'Customers don’t see channels. They see one business, several times.',
    body: [
      'Decide what you want to be known for, then let each channel say it in its own way.',
      'Measure enquiries rather than likes, and move budget towards what brings real conversations.',
    ],
  },
  {
    topic: 'AI Agents',
    date: '24 March 2026',
    title: 'Why 24/7 WhatsApp AI response boosts conversions by 300%',
    summary: 'Modern consumers in Sri Lanka and abroad expect replies in seconds, not hours.',
    body: [
      'When prospective buyers reach out on WhatsApp after seeing an ad or visiting your site, prompt answers determine whether you close the sale or they move to a competitor.',
      'Automated AI booking and customer agents qualify customer intent, answer specific product queries, and hand over high-value deals directly to your sales team.',
    ],
  },
  {
    topic: 'Software',
    date: '10 March 2026',
    title: 'Monolithic vs Headless: Choosing the right stack for local commerce',
    summary: 'A fast frontend coupled with flexible backend APIs creates resilient customer experiences.',
    body: [
      'Traditional heavy CMS platforms often suffer from slow page load speeds and fragile plugin dependencies.',
      'Headless architectures using Next.js and serverless deployments deliver sub-second page loads, boosting Google Core Web Vitals and organic search rankings.',
    ],
  },
];

export default function NewsClient() {
  const [topic, setTopic] = useState('All');
  const [open, setOpen] = useState(null);

  const shown = articles.filter((a) => topic === 'All' || a.topic === topic);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-ink font-body text-white selection:bg-lilac selection:text-ink">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12">
        <Header active="news" />

        <main>
          {/* Hero Section */}
          <PageIntro
            title="News & Insights"
            intro="Notes from the Seranex team on software engineering, AI agents, and digital growth."
            coil="hero"
          />

          {/* Topic Filter Pills */}
          <div className="flex flex-wrap gap-2 border-t border-line pt-8" role="group" aria-label="Filter by topic">
            {['All', 'AI Agents', 'Software', 'Marketing'].map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={topic === option}
                onClick={() => setTopic(option)}
                className={`min-h-11 whitespace-nowrap rounded-full px-5 text-sm font-medium transition-colors duration-150 ease-strong ${
                  topic === option
                    ? 'border border-white bg-white text-ink font-semibold'
                    : 'border border-white/40 text-white hover:border-white'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          {/* Articles Accordion List */}
          {shown.length === 0 ? (
            <p className="py-20 text-lg text-mist">No articles here yet. Check back soon.</p>
          ) : (
            <ul className="mb-16 mt-8 border-b border-line">
              {shown.map((article, index) => {
                const expanded = open === article.title;
                const lead = index === 0;
                return (
                  <li key={article.title} className="border-t border-line">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setOpen(expanded ? null : article.title)}
                      className={`group grid w-full grid-cols-[1fr_auto] items-start gap-x-6 text-left md:grid-cols-[12rem_1fr_auto] ${
                        lead ? 'py-10 md:py-14' : 'py-7'
                      }`}
                    >
                      <span className="col-span-2 mb-2 text-sm text-mist md:col-span-1 md:mb-0 md:pt-2">
                        <span className="text-lilac font-medium">{article.topic}</span>
                        <span className="ml-3 md:ml-0 md:block">{article.date}</span>
                      </span>

                      <span className="min-w-0">
                        <span
                          className={`block text-balance font-display font-semibold tracking-[-0.035em] text-white transition-colors duration-150 ease-strong group-hover:text-lilac ${
                            lead ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'
                          }`}
                        >
                          {article.title}
                        </span>
                        <span className="mt-3 block max-w-2xl text-base leading-relaxed text-mist">
                          {article.summary}
                        </span>
                      </span>

                      <span className="mt-1 text-white group-hover:text-lilac transition-colors">
                        {expanded ? (
                          <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" />
                          </svg>
                        ) : (
                          <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                          </svg>
                        )}
                      </span>
                    </button>

                    {expanded && (
                      <div className="max-w-2xl space-y-4 pb-10 text-base leading-relaxed text-white/90 md:ml-[13.5rem] md:text-lg animate-fadeIn">
                        {article.body.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {/* Contact CTA */}
          <ContactCta
            title="Have a technical challenge?"
            text="Let's build a software solution or AI agent tailored to automate your business operations."
          />
        </main>

        <SiteFooter />
      </div>

      <WhatsAppButton />
    </div>
  );
}
