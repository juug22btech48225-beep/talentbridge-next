import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Fade from '@/components/Fade';
import { TLink } from '@/components/PageTransition';
import { POST } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Insights',
  description: 'Research, updates, and market perspectives from the Talentbridge portfolio.'
};

export default function InsightsPage() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Research & *perspectives.*" lead="Research, updates, and market perspectives from the Talentbridge portfolio." crumbs={[{ label: 'Insights' }]} />
      <section className="pad pb-28 md:pb-44" aria-label="Articles">
        <Fade>
          <TLink href={`/insights/${POST.slug}`} data-cursor="Read" className="group grid gap-8 border-y border-white/15 py-12 md:grid-cols-12 md:py-16">
            <div className="md:col-span-3">
              <p className="eyebrow">Article · {POST.year}</p>
              <p className="eyebrow mt-2">3 min read</p>
            </div>
            <div className="md:col-span-8">
              <h2 className="text-big font-bold transition-transform duration-500 group-hover:translate-x-3">{POST.t}</h2>
              <p className="mt-5 max-w-xl text-lg text-paper/70">{POST.d}</p>
              <span className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] group-hover:text-accent">Read article <ArrowUpRight size={16} /></span>
            </div>
          </TLink>
        </Fade>
      </section>
    </>
  );
}
