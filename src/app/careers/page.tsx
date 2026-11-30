import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Fade from '@/components/Fade';
import Words from '@/components/Words';
import Clock from '@/components/Clock';
import NextLink from '@/components/NextLink';
import { CITIES } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Build the companies that define industries. Join our team of 120+ operators worldwide.'
};

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Build the companies that define *industries.*" lead="Join our team of 120+ operators worldwide." crumbs={[{ label: 'Careers' }]} />
      <section className="pad grid gap-10 pb-20 md:grid-cols-12 md:pb-32" aria-label="Build from within">
        <p className="eyebrow md:col-span-3">Build from within</p>
        <div className="md:col-span-8">
          <h2 className="text-big font-bold"><Words text="Extreme conviction. Operational *depth.*" /></h2>
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-paper/70">
            <p>We seek individuals with extreme conviction, operational depth, and a desire to build from within.</p>
            <p>Whether in engineering at our Bangalore innovation center, enterprise partnerships in Sydney or London, robotics in San Francisco, or group strategy in Singapore, a career at Talentbridge means complete alignment with the ventures you scale.</p>
          </div>
          <a href="mailto:hello@talentbridge.co?subject=Careers%20at%20Hunt%20Global" className="btn-pill btn-solid mt-10">Contact our talent team <ArrowUpRight size={16} /></a>
        </div>
      </section>
      <section className="pad pb-28 md:pb-40" aria-label="Locations">
        <Fade as="ul" stagger className="border-t border-white/15">
          {CITIES.map((c) => (
            <li key={c.n} className="flex items-baseline justify-between gap-6 border-b border-white/15 py-6 md:py-8">
              <span className="text-3xl font-bold tracking-[-0.03em] md:text-6xl">{c.n}</span>
              <span className="flex gap-6 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-mute"><span>{c.t}</span><span className="hidden w-14 text-right sm:inline"><Clock tz={c.tz} /></span></span>
            </li>
          ))}
        </Fade>
      </section>
      <NextLink href="/contact" label="Contact" />
    </>
  );
}
