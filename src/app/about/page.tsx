import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import AboutSection from '@/components/AboutSection';
import Fade from '@/components/Fade';
import Words from '@/components/Words';
import NextLink from '@/components/NextLink';
import { BADGES, VALUES } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About',
  description: "Singapore's Global Technology Holding Group. We build the companies that define industries."
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Talentbridge"
        title="We build the companies that define *industries.*"
        lead="A Singapore institution. Built for the world."
        crumbs={[{ label: 'About' }]}
      />
      <section className="pad grid gap-10 pb-24 md:grid-cols-12 md:pb-40" aria-label="Vision and values">
        <p className="eyebrow md:col-span-3">Vision &amp; values</p>
        <div className="md:col-span-8">
          <h2 className="text-big font-bold"><Words text="We don't dabble. We *dominate.*" /></h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/70">
            Talentbridge is built on a foundation of Conviction, Discipline, Ownership, Execution, Partnership, and Long-term thinking. Our conviction is backed by our own capital,
            ensuring complete alignment with the ventures we build. We execute with precision, leveraging our 120+ team of operators who work from within, driving growth rather than advising from the sidelines.
          </p>
          <Fade as="ul" stagger className="mt-12 grid grid-cols-2 gap-px bg-white/10 md:grid-cols-3">
            {VALUES.map((v) => <li key={v} className="bg-ink px-5 py-8 text-xl font-bold tracking-tight md:text-2xl">{v}</li>)}
          </Fade>
        </div>
      </section>
      <AboutSection />
      <section className="pad border-t border-white/10 py-20 md:py-32" aria-label="Recognition">
        <div className="grid gap-10 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">Recognition &amp; compliance</p>
          <div className="md:col-span-8">
            <h2 className="text-big font-bold"><Words text="Institutional validation across our operating regions." /></h2>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/70">
              Our portfolio companies frequently achieve industry accolades for advancements in enterprise AI, construction intelligence, and robotics, reflecting our core strategy of building proprietary, patent-protected IP.
            </p>
            <Fade as="ul" stagger className="mt-10 flex flex-wrap gap-3">
              {BADGES.map((b) => <li key={b} className="rounded-full border border-white/25 px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.1em]">{b}</li>)}
            </Fade>
          </div>
        </div>
      </section>
      <NextLink href="/regions" label="Global presence" />
    </>
  );
}
