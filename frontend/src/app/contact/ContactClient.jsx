"use client";
import React, { useState } from 'react';
import { Header } from '../../components/design/Header';
import { PageIntro } from '../../components/design/PageIntro';
import { SiteFooter } from '../../components/design/SiteFooter';
import { WhatsAppButton } from '../../components/design/WhatsAppButton';

export default function ContactClient() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: 'Web Design & Development',
    message: '',
  });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', message: 'Sending your inquiry...' });

    const submission = new FormData();
    submission.append('access_key', 'a90ad6f2-a2e3-4dec-a919-676511826c54');
    submission.append('name', `${formData.firstName} ${formData.lastName}`.trim());
    submission.append('email', formData.email);
    submission.append('phone', formData.phone);
    submission.append('service', formData.service);
    submission.append('message', formData.message);
    submission.append('from_name', 'Seranex Lanka Website Inquiry');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: submission,
      });
      const data = await response.json();
      if (data.success) {
        setStatus({
          state: 'success',
          message: 'Thank you! Your message has been sent successfully. We will contact you within 24 hours.',
        });
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          service: 'Web Design & Development',
          message: '',
        });
      } else {
        setStatus({
          state: 'error',
          message: data.message || 'Something went wrong. Please try again or message us directly on WhatsApp.',
        });
      }
    } catch (err) {
      setStatus({
        state: 'error',
        message: 'Network error. Please try again or contact us directly on WhatsApp.',
      });
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-ink font-body text-white selection:bg-lilac selection:text-ink">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-12">
        <Header active="contact" />

        <main>
          {/* Header Intro */}
          <PageIntro
            title="Let's Talk"
            intro="Tell us about what you want to build or what slows your team down. We’ll respond with clear ideas, honest advice, and an execution roadmap."
            coil="about"
          />

          {/* Contact Details & Interactive Form */}
          <section className="pb-24 pt-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
              
              {/* Left Column: Direct Info Cards */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-8">
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-white mb-6">
                    Direct Contact Channels
                  </h2>
                  <p className="text-mist text-base leading-relaxed mb-8">
                    Prefer direct conversation? Reach us through any of our channels below. Our engineering and consulting team is ready to assist.
                  </p>

                  <div className="space-y-4">
                    {/* WhatsApp */}
                    <a
                      href="https://wa.me/94728382638?text=Hello%20Seranex%2C%20I%20would%20like%20to%20discuss%20a%20project"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-2xl border border-line bg-[#080424] p-5 transition-all duration-200 hover:border-whatsapp/50 hover:bg-[#0a052e]"
                    >
                      <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-whatsapp/15 text-whatsapp group-hover:bg-whatsapp group-hover:text-white transition-colors">
                        <svg className="size-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.030-.967-.273-.099-.471-.148-.670.150-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.150-1.255-.463-2.390-1.475-.883-.788-1.480-1.761-1.653-2.059-.173-.297-.018-.458.130-.606.134-.133.298-.347.446-.520.149-.174.198-.298.298-.497.099-.198.050-.371-.025-.520-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.500-.669-.510-.173-.008-.371-.010-.570-.010-.198 0-.520.074-.792.372-.272.297-1.040 1.016-1.040 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.200 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.360.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.570-.347m-5.421 7.403h-.004a9.870 9.870 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.860 9.860 0 0 1-1.510-5.260c.001-5.450 4.436-9.884 9.888-9.884 2.640 0 5.122 1.030 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.450-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.050 0C5.495 0 .160 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 0 0-3.480-8.413Z" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-display text-xs text-mist font-medium uppercase tracking-wider">Fast Response</div>
                        <div className="font-display text-base font-semibold text-white group-hover:text-whatsapp transition-colors">
                          Chat on WhatsApp
                        </div>
                      </div>
                    </a>

                    {/* Phone */}
                    <div className="flex items-center gap-4 rounded-2xl border border-line bg-[#080424] p-5">
                      <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-lilac/15 text-lilac">
                        <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-display text-xs text-mist font-medium uppercase tracking-wider">Phone / WhatsApp</div>
                        <a href="tel:+94728382638" className="font-display text-base font-semibold text-white hover:text-lilac transition-colors">
                          +94 72 838 2638
                        </a>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-4 rounded-2xl border border-line bg-[#080424] p-5">
                      <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-lilac/15 text-lilac">
                        <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-display text-xs text-mist font-medium uppercase tracking-wider">Direct Email</div>
                        <a href="mailto:info@seranex.lk" className="font-display text-base font-semibold text-white hover:text-lilac transition-colors">
                          info@seranex.lk
                        </a>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-4 rounded-2xl border border-line bg-[#080424] p-5">
                      <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-lilac/15 text-lilac">
                        <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-display text-xs text-mist font-medium uppercase tracking-wider">Headquarters</div>
                        <p className="font-display text-base font-semibold text-white">
                          No. 20 A, Amuna Rd, Seeduwa, Sri Lanka
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Office hours badge */}
                <div className="rounded-2xl border border-line/80 bg-white/5 p-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-lilac">
                    <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                    Office Hours
                  </div>
                  <p className="mt-2 text-sm text-mist">
                    Monday to Saturday, 8:30 AM to 6:00 PM (Sri Lanka Time, UTC+5:30)
                  </p>
                </div>
              </div>

              {/* Right Column: High-converting Form */}
              <div className="lg:col-span-7">
                <div className="rounded-[2.5rem] border border-line bg-[#080424] p-7 sm:p-10 shadow-2xl">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                    Send Us a Message
                  </h3>
                  <p className="text-mist text-sm sm:text-base mb-8">
                    Fill in your details below and we’ll get back to you with custom recommendations.
                  </p>

                  {status.message && (
                    <div
                      className={`mb-6 rounded-2xl p-4 text-sm font-medium ${
                        status.state === 'success'
                          ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                          : status.state === 'error'
                          ? 'border border-rose-500/30 bg-rose-500/10 text-rose-300'
                          : 'border border-lilac/30 bg-lilac/10 text-lilac'
                      }`}
                    >
                      {status.message}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="firstName" className="block text-xs font-semibold text-mist uppercase tracking-wider mb-2">
                          First Name *
                        </label>
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={handleChange}
                          placeholder="Kamal"
                          className="w-full rounded-xl border border-line bg-ink/70 px-4 py-3 text-white placeholder-mist/40 outline-none transition-all focus:border-lilac focus:ring-1 focus:ring-lilac"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-xs font-semibold text-mist uppercase tracking-wider mb-2">
                          Last Name *
                        </label>
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={handleChange}
                          placeholder="Perera"
                          className="w-full rounded-xl border border-line bg-ink/70 px-4 py-3 text-white placeholder-mist/40 outline-none transition-all focus:border-lilac focus:ring-1 focus:ring-lilac"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-mist uppercase tracking-wider mb-2">
                          Work Email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="kamal@company.lk"
                          className="w-full rounded-xl border border-line bg-ink/70 px-4 py-3 text-white placeholder-mist/40 outline-none transition-all focus:border-lilac focus:ring-1 focus:ring-lilac"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-xs font-semibold text-mist uppercase tracking-wider mb-2">
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+94 7X XXX XXXX"
                          className="w-full rounded-xl border border-line bg-ink/70 px-4 py-3 text-white placeholder-mist/40 outline-none transition-all focus:border-lilac focus:ring-1 focus:ring-lilac"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-xs font-semibold text-mist uppercase tracking-wider mb-2">
                        I am interested in
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-line bg-[#03001a] px-4 py-3 text-white outline-none transition-all focus:border-lilac focus:ring-1 focus:ring-lilac"
                      >
                        <option value="Web Design & Development">Web Design &amp; Development</option>
                        <option value="Custom Software Development">Custom Software Development</option>
                        <option value="AI Digital Staff & Automation">AI Digital Staff &amp; Automation</option>
                        <option value="Mobile App Development">Mobile App Development</option>
                        <option value="E-Commerce Solutions">E-Commerce Solutions</option>
                        <option value="Other Consulting">Other Consulting</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold text-mist uppercase tracking-wider mb-2">
                        Project Details / Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your business goals, timeline, and current requirements..."
                        className="w-full rounded-xl border border-line bg-ink/70 px-4 py-3 text-white placeholder-mist/40 outline-none transition-all focus:border-lilac focus:ring-1 focus:ring-lilac resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status.state === 'sending'}
                      className="w-full rounded-xl bg-violet-brand py-4 font-display text-base font-semibold text-white shadow-xl transition-all duration-200 hover:bg-violet-600 active:scale-[0.99] disabled:opacity-50"
                    >
                      {status.state === 'sending' ? 'Sending Inquiry...' : 'Submit Inquiry'}
                    </button>
                  </form>
                </div>
              </div>

            </div>
          </section>
        </main>

        <SiteFooter />
      </div>

      <WhatsAppButton />
    </div>
  );
}
