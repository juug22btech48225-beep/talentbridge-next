'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import Words from './Words';
import Fade from './Fade';
import Magnetic from './Magnetic';
import Mark from './Mark';
import Clock from './Clock';
import { SITE } from '@/lib/content';

/** Section 7 — contact: huge headline, animated ambient background, and a form that opens the visitor's email client. */
export default function ContactSection({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `Enquiry from ${d.get('name')}`;
    const body = `${d.get('message')}\n\n— ${d.get('name')} (${d.get('email')})${d.get('company') ? `\nCompany: ${d.get('company')}` : ''}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field = 'w-full border-b border-white/25 bg-transparent py-4 text-lg text-paper outline-none transition-colors placeholder:text-paper/35 focus:border-accent';

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-ink py-24 md:py-40" aria-labelledby="contact-h">
      {/* animated ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-[10%] -top-[20%] h-[60vmax] w-[60vmax] rounded-full bg-accent/25 blur-[120px]" style={{ animation: 'drift-a 22s ease-in-out infinite' }} />
        <div className="absolute -bottom-[25%] -right-[10%] h-[55vmax] w-[55vmax] rounded-full bg-[#2b4d8f]/35 blur-[130px]" style={{ animation: 'drift-b 28s ease-in-out infinite' }} />
        <Mark className="absolute -right-[12%] top-[8%] h-[70vmin] w-[70vmin] text-white opacity-[0.045]" accent={false} />
        <div className="absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" style={{ animation: 'spin-slow 60s linear infinite' }}>
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-accent" />
        </div>
      </div>

      <div className="pad">
        <p className="eyebrow mb-6 flex items-center gap-3"><span className="inline-block h-px w-10 bg-accent" />Contact</p>
        <h2 id="contact-h" className="text-mega max-w-[12ch] font-bold">
          <Words text={compact ? 'Start a *conversation.*' : "Let's build what's *next.*"} />
        </h2>
        <p className="mt-8 max-w-lg text-lg leading-relaxed text-paper/70">For investment opportunities, strategic partnerships and portfolio enquiries.</p>

        <div className="mt-14 grid gap-14 md:mt-24 md:grid-cols-12 md:gap-8">
          <Fade stagger className="space-y-9 md:col-span-4">
            <div>
              <p className="eyebrow mb-2">Direct email</p>
              <a href={`mailto:${SITE.email}`} className="group inline-flex items-center gap-2 text-2xl font-bold tracking-tight hover:text-accent md:text-3xl">
                {SITE.email}<ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>
            <div>
              <p className="eyebrow mb-2">Registered office</p>
              <p className="max-w-[16rem] leading-relaxed text-paper/80">{SITE.address}</p>
            </div>
            <div>
              <p className="eyebrow mb-2">Singapore time</p>
              <p className="font-mono text-2xl"><Clock tz="Asia/Singapore" /></p>
            </div>
            <div>
              <p className="eyebrow mb-2">Follow</p>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent">LinkedIn<ArrowUpRight size={16} /></a>
            </div>
          </Fade>

          <Fade className="md:col-span-7 md:col-start-6">
            <form onSubmit={onSubmit} className="space-y-6" aria-label="Contact form">
              <div className="grid gap-6 md:grid-cols-2">
                <label className="block"><span className="sr-only">Name</span><input required name="name" autoComplete="name" placeholder="Your name" className={field} /></label>
                <label className="block"><span className="sr-only">Email</span><input required type="email" name="email" autoComplete="email" placeholder="Email address" className={field} /></label>
              </div>
              <label className="block"><span className="sr-only">Company</span><input name="company" autoComplete="organization" placeholder="Company (optional)" className={field} /></label>
              <label className="block"><span className="sr-only">Message</span><textarea required name="message" rows={4} placeholder="How can we help?" className={`${field} resize-none`} /></label>
              <div className="flex flex-wrap items-center gap-5 pt-3">
                <Magnetic>
                  <button type="submit" className="btn-pill btn-solid">Send message <Send size={15} /></button>
                </Magnetic>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mute" role="status">
                  {sent ? 'Your email app has opened — press send there.' : `Opens your email app, addressed to ${SITE.email}`}
                </p>
              </div>
            </form>
          </Fade>
        </div>
      </div>
    </section>
  );
}
