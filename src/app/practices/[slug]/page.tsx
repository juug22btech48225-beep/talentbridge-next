import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Fade from '@/components/Fade';
import Words from '@/components/Words';
import NextLink from '@/components/NextLink';
import { TLink } from '@/components/PageTransition';
import { COMPANIES, PRACTICES, practice } from '@/lib/content';

export function generateStaticParams() {
  return PRACTICES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = practice(slug);
  return p ? { title: p.t, description: p.p } : {};
}

export default async function PracticePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = practice(slug);
  if (!p) notFound();
  const i = PRACTICES.indexOf(p);
  const next = PRACTICES[(i + 1) % PRACTICES.length];
  const cos = COMPANIES.filter((c) => p.cos.includes(c.slug));

  return (
    <>
      <PageHero eyebrow={p.lead} title={p.t} lead={p.p} crumbs={[{ label: 'What we do', href: '/practices' }, { label: p.t }]} />
      <Fade className="pad">
        <div className="relative aspect-[16/8] w-full overflow-hidden bg-char">
          <Image src={p.img} alt="" fill priority sizes="100vw" className="object-cover" />
        </div>
      </Fade>
      <section className="pad grid gap-10 py-20 md:grid-cols-12 md:py-32" aria-label="Detail">
        <p className="eyebrow md:col-span-3">The approach</p>
        <h2 className="text-big font-bold md:col-span-8"><Words text={p.more} /></h2>
      </section>
      <section className="pad border-t border-white/10 py-16 md:py-24" aria-label="Companies">
        <p className="eyebrow mb-8">Companies on this path</p>
        <ul className="border-t border-white/15">
          {cos.map((c) => (
            <li key={c.slug} className="border-b border-white/15">
              <TLink href={`/work/${c.slug}`} data-cursor="View" className="group flex items-center justify-between gap-6 py-6 md:py-8">
                <span className="text-3xl font-bold tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-3 md:text-6xl">{c.name}</span>
                <span className="flex items-center gap-4 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mute">
                  <span className="hidden sm:inline">{c.cat}</span><ArrowUpRight className="group-hover:text-accent" />
                </span>
              </TLink>
            </li>
          ))}
        </ul>
      </section>
      <NextLink href={`/practices/${next.slug}`} label={next.t} kicker="Next practice" />
    </>
  );
}
