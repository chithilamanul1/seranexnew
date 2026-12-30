"use client";
import React, { useState } from 'react';
import { Header } from '../../components/design/Header';
import { PageIntro } from '../../components/design/PageIntro';
import { SiteFooter } from '../../components/design/SiteFooter';
import { WhatsAppButton } from '../../components/design/WhatsAppButton';

const topics = ['Custom software', 'AI agents', 'A website', 'Digital marketing'];

const contact = {
  email: 'info@seranex.lk',
  phone: '+94 72 838 2638',
  phoneHref: 'tel:+94728382638',
  whatsappHref: 'https://wa.me/94728382638',
  address: 'No. 20 A, Amuna Rd, Seeduwa',
};

const whatsappMessage = (text) => `${contact.whatsappHref}?text=${encodeURIComponent(text)}`;

const fieldClass =
  'mt-2 block w-full rounded-2xl border border-white/30 bg-transparent px-4 py-3 text-base text-white outline-none focus:border-white transition-colors aria-[invalid=true]:border-lilac';

export default function ContactClient() {
  const [status, setStatus] = useState('default'); // 'default' | 'error' | 'sent'
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const text = `Hi Seranex, I'm ${name.trim()}. I'd like help with ${topic}.\n\n${message.trim()}`;
  const missingName = status === 'error' && !name.trim();
  const missingMessage = status === 'error' && !message.trim();

  const submit = async (event) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setStatus('error');
      return;
    }

    // Submit copy to Web3Forms silently in background
    try {
      const submission = new FormData();
      submission.append('access_key', 'a90ad6f2-a2e3-4dec-a919-676511826c54');
      submission.append('name', name.trim());
      submission.append('service', topic);
      submission.append('message', message.trim());
      submission.append('from_name', 'Seranex Lanka Contact Page');
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: submission,
      }).catch(() => {});
    } catch (_) {}

    // Open WhatsApp prefilled message
    window.open(whatsappMessage(text), '_blank', 'noopener');
    setStatus('sent');
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-ink font-body text-white selection:bg-lilac selection:text-ink">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12">
        <Header active="contact" />

        <main>
          <PageIntro
            title="Get In Touch"
            intro="Tell us about the problem you want solved. We’ll take it from there."
            coil="hero"
          />

          <div className="grid gap-12 border-t border-line py-12 lg:grid-cols-[7fr_4fr] lg:gap-20 lg:py-16">
            {status === 'sent' ? (
              <section role="status" className="self-start rounded-3xl bg-indigo-bar p-8 md:p-12">
                <h2 className="font-display text-3xl font-semibold tracking-[-0.04em]">One more step in WhatsApp</h2>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-white/90">
                  Your message is filled in there. Press send and it reaches our team.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('default')}
                  className="mt-8 rounded-full border border-white px-6 py-3 font-display text-sm font-medium transition-colors duration-150 ease-strong hover:bg-white hover:text-ink"
                >
                  Back to the form
                </button>
              </section>
            ) : (
              <form onSubmit={submit} noValidate className="flex min-w-0 flex-col gap-8">
                <fieldset>
                  <legend className="mb-3 text-sm text-mist">What do you need?</legend>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((option) => (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={topic === option}
                        onClick={() => setTopic(option)}
                        className={`min-h-11 whitespace-nowrap rounded-full border px-5 text-sm font-medium transition-colors duration-150 ease-strong ${
                          topic === option
                            ? 'border-white bg-white text-ink'
                            : 'border-white/40 text-white hover:border-white'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label className="block">
                  <span className="text-sm text-mist">Your name</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    placeholder="Enter your name"
                    aria-invalid={missingName}
                    className={fieldClass}
                  />
                  {missingName && (
                    <span className="mt-2 block text-sm text-lilac">Add your name so we know who to reply to.</span>
                  )}
                </label>

                <label className="block">
                  <span className="text-sm text-mist">What slows your team down?</span>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    placeholder="Describe your current process, project requirements, or challenges..."
                    aria-invalid={missingMessage}
                    className={`${fieldClass} resize-y`}
                  />
                  {missingMessage && (
                    <span className="mt-2 block text-sm text-lilac">Write a line or two about what you need.</span>
                  )}
                </label>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                  <button
                    type="submit"
                    className="min-h-12 rounded-full bg-white px-8 font-display text-sm font-semibold text-ink transition-all duration-150 ease-strong hover:bg-lilac active:scale-95 shadow-lg shadow-white/10"
                  >
                    Send on WhatsApp
                  </button>
                  <a
                    href={`mailto:${contact.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(text)}`}
                    className="py-2 text-sm font-medium text-mist transition-colors duration-150 ease-strong hover:text-lilac"
                  >
                    Or send by email
                  </a>
                </div>
              </form>
            )}

            <address className="flex flex-col not-italic">
              {[
                { label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
                { label: 'Phone', value: contact.phone, href: contact.phoneHref },
                {
                  label: 'Office',
                  value: contact.address,
                  href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`,
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === 'Office' ? '_blank' : undefined}
                  rel="noreferrer"
                  className="border-b border-line py-5 first:pt-0 transition-colors duration-150 ease-strong hover:text-lilac group"
                >
                  <span className="block text-sm text-mist">{item.label}</span>
                  <span className="mt-1 block break-words font-display text-xl font-medium text-white group-hover:text-lilac transition-colors">
                    {item.value}
                  </span>
                </a>
              ))}
            </address>
          </div>
        </main>

        <SiteFooter />
      </div>

      <WhatsAppButton />
    </div>
  );
}
