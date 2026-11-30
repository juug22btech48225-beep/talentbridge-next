import type { Metadata } from 'next';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import Fade from '@/components/Fade';
import Clock from '@/components/Clock';
import NextLink from '@/components/NextLink';
import { CITIES, REGIONS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Global presence',
  description: 'Governed from Singapore. Delivering autonomous intelligence to the world.'
};

export default function RegionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Global presence"
        title="Governed from *Singapore.*"
        lead="Delivering autonomous intelligence to the world. Our global footprint is defined not by capital deployment, but by enterprise partnership."
        crumbs={[{ label: 'Global presence' }]}
      />
      <section className="pad grid gap-10 pb-20 md:grid-cols-12 md:pb-32" aria-label="Enterprise partnership">
        <p className="eyebrow md:col-span-3">Regional growth</p>
        <div className="space-y-6 text-lg leading-relaxed text-paper/70 md:col-span-7">
          <p>We partner with large institutional clients across our key regions to build, integrate, and scale autonomous AI solutions.</p>
          <p>By deploying our proprietary operating systems into these markets, we help accelerate regional growth, enabling our partners to operate with unprecedented intelligence and efficiency. Every deployment is orchestrator-led and governed from our Singapore headquarters, ensuring institutional-grade security and capability globally.</p>
        </div>
      </section>
      <section className="pad" aria-label="Operating regions">
        <Fade as="ul" stagger className="grid gap-px bg-white/10 md:grid-cols-2">
          {REGIONS.map((r, i) => (
            <li key={r.t} className="bg-ink p-8 md:p-12">
              <p className="eyebrow mb-6">{String(i + 1).padStart(2, '0')}</p>
              <h2 className="text-big font-bold">{r.t}</h2>
              <p className="mt-5 max-w-sm leading-relaxed text-paper/70">{r.p}</p>
            </li>
          ))}
        </Fade>
      </section>
      <section className="pad py-24 md:py-36" aria-label="Cities">
        <p className="eyebrow mb-8">Strategic nodes</p>
        <Fade as="ul" stagger className="grid grid-cols-2 gap-px bg-white/10 md:grid-cols-5">
          {CITIES.map((c) => (
            <li key={c.n} className="group relative aspect-[3/4] overflow-hidden bg-ink p-4">
              <Image src={c.img} alt="" fill sizes="(min-width:768px) 20vw, 50vw" className="object-cover opacity-35 transition-all duration-700 group-hover:scale-105 group-hover:opacity-70" />
              <div className="relative flex h-full flex-col justify-between">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper/75">{c.t}</span>
                <div>
                  <p className="text-2xl font-bold tracking-tight">{c.n}</p>
                  <p className="mt-1 font-mono text-sm text-paper/75"><Clock tz={c.tz} /></p>
                </div>
              </div>
            </li>
          ))}
        </Fade>
      </section>
      <NextLink href="/insights" label="Insights" />
    </>
  );
}
