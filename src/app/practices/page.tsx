import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Fade from '@/components/Fade';
import NextLink from '@/components/NextLink';
import Marquee from '@/components/Marquee';
import { TLink } from '@/components/PageTransition';
import { PRACTICES, PRACTICE_BODY } from '@/lib/content';

export const metadata: Metadata = {
  title: 'What we do',
  description: 'Our practice areas represent the convergence of capital, technology, and operating capability.'
};

export default function PracticesPage() {
  return (
    <>
      <PageHero eyebrow="Practice areas" title="Capital, technology and *operating* capability." crumbs={[{ label: 'What we do' }]}>
        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-14">
          {PRACTICE_BODY.map((p) => <Fade as="p" key={p.slice(0, 20)} className="text-lg leading-relaxed text-paper/70">{p}</Fade>)}
        </div>
      </PageHero>
      <Marquee items={['Permanent Capital', 'Operational Depth', 'IP at the Core', 'Global by Design']} />
      <section className="pad py-20 md:py-32" aria-label="Practice areas">
        <ul className="space-y-20 md:space-y-32">
          {PRACTICES.map((p, i) => (
            <Fade as="li" key={p.slug}>
              <TLink href={`/practices/${p.slug}`} data-cursor="Open" className={`group grid items-center gap-8 md:grid-cols-12 ${i % 2 ? 'md:[&>div:first-child]:order-2' : ''}`}>
                <div className="relative aspect-[16/11] overflow-hidden bg-char md:col-span-7">
                  <Image src={p.img} alt="" fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
                </div>
                <div className="md:col-span-5 md:px-6">
                  <p className="eyebrow mb-4">{String(i + 1).padStart(2, '0')} — {p.lead}</p>
                  <h2 className="text-big font-bold">{p.t}</h2>
                  <p className="mt-5 max-w-md leading-relaxed text-paper/70">{p.p}</p>
                  <span className="mt-7 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] group-hover:text-accent">Explore <ArrowUpRight size={16} /></span>
                </div>
              </TLink>
            </Fade>
          ))}
        </ul>
      </section>
      <NextLink href="/about" label="About Talentbridge" />
    </>
  );
}
